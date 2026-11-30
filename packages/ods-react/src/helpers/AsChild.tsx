import classNames from 'classnames';
import { type CSSProperties, Children, type HTMLAttributes, type ReactElement, type ReactNode, type RefAttributes, cloneElement, forwardRef, isValidElement } from 'react';

type StyleProp = {
  className?: string,
  style?: CSSProperties,
}

type AsChildProp<DefaultElementProps> =
  | ({ asChild?: false } & DefaultElementProps & StyleProp)
  | ({ asChild: true, children: ReactNode, ref?: any } & StyleProp) // eslint-disable-line @typescript-eslint/no-explicit-any

type Handler = (event: { defaultPrevented: boolean }) => void;

/* An event prop set on both the component and its child runs the child's first, then the
   component's, unless the child prevented the default: the component keeps its behavior
   (an edit trigger still opens the field) and the child can still opt out of it. */
function composeHandlers(props: object, childProps: object): Record<string, Handler> {
  const own = props as Record<string, unknown>;
  const child = childProps as Record<string, unknown>;

  return Object.fromEntries(Object.keys(own)
    .filter((name) => /^on[A-Z]/.test(name) && typeof own[name] === 'function' && typeof child[name] === 'function')
    .map((name) => [name, (event: { defaultPrevented: boolean }): void => {
      (child[name] as Handler)(event);
      if (!event.defaultPrevented) {
        (own[name] as Handler)(event);
      }
    }]));
}

const AsChildSlot = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { children?: ReactNode }>(({
  children,
  ...props
}, ref): ReactElement | null => {
  if (isValidElement(children)) {
    const child = children as ReactElement<HTMLAttributes<HTMLElement> & RefAttributes<HTMLElement>>;
    return cloneElement(child, {
      ref,
      ...props,
      ...child.props,
      ...composeHandlers(props, child.props),
      className: classNames(
        props.className,
        child.props.className,
      ),
      style: {
        ...props.style,
        ...child.props.style,
      },
    });
  }

  if (Children.count(children) > 1) {
    Children.only(null);
  }

  return null;
});

export {
  type AsChildProp,
  AsChildSlot,
};
