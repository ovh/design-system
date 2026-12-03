import classNames from 'classnames';
import { type CSSProperties, Children, type HTMLAttributes, type ReactElement, type ReactNode, type RefAttributes, cloneElement, forwardRef, isValidElement, useMemo } from 'react';
import { type EventHandler, composeEventHandlers } from '../utils/event';
import { composeRefs, getElementRef } from '../utils/ref';

type StyleProp = {
  className?: string,
  style?: CSSProperties,
}

type AsChildProp<DefaultElementProps> =
  | ({ asChild?: false } & DefaultElementProps & StyleProp)
  | ({ asChild: true, children: ReactNode, ref?: any } & StyleProp) // eslint-disable-line @typescript-eslint/no-explicit-any

/* An event prop set on both the component and its child runs the child's first, then the
   component's, unless the child prevented the default: the component keeps its behavior
   (an edit trigger still opens the field) and the child can still opt out of it. */
function composeHandlers(props: object, childProps: object): Record<string, EventHandler<unknown>> {
  const own = props as Record<string, unknown>;
  const child = childProps as Record<string, unknown>;

  return Object.fromEntries(Object.keys(own)
    .filter((name) => /^on[A-Z]/.test(name) && typeof own[name] === 'function' && typeof child[name] === 'function')
    .map((name) => [name, composeEventHandlers(child[name] as EventHandler<unknown>, own[name] as EventHandler<unknown>)]));
}

const AsChildSlot = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { children?: ReactNode }>(({
  children,
  ...props
}, ref): ReactElement | null => {
  const childRef = isValidElement(children) ? getElementRef<HTMLElement>(children) : undefined;
  const composedRef = useMemo(() => (ref && childRef ? composeRefs(ref, childRef) : (ref ?? childRef)), [ref, childRef]);

  if (isValidElement(children)) {
    const child = children as ReactElement<HTMLAttributes<HTMLElement> & RefAttributes<HTMLElement>>;

    return cloneElement(child, {
      ...props,
      ...child.props,
      ...composeHandlers(props, child.props),
      className: classNames(
        props.className,
        child.props.className,
      ),
      // Set after the child props, which hold the child's own ref under React 19.
      ref: composedRef,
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
