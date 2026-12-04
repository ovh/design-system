import { type ReactElement, type Ref, type RefCallback } from 'react';

type RefCleanup = () => void;

/**
 * Give the node to every ref. A callback ref that returns a cleanup (React 19) gets it called
 * instead of being called with null.
 */
function composeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  return (node: T | null): RefCleanup => {
    const cleanups = refs.map((ref): RefCleanup | undefined => {
      if (typeof ref === 'function') {
        const cleanup = ref(node);
        return typeof cleanup === 'function' ? cleanup : (): void => {
          ref(null);
        };
      }

      if (ref) {
        ref.current = node;
        return (): void => {
          ref.current = null;
        };
      }
    });

    return (): void => cleanups.forEach((cleanup) => cleanup?.());
  };
}

/**
 * The ref set on an element: React 19 moved it to its props, and each version warns when the
 * other place is read.
 */
function getElementRef<T>(element: ReactElement): Ref<T> | undefined {
  const propsRefGetter = Object.getOwnPropertyDescriptor(element.props, 'ref')?.get;

  if (propsRefGetter && 'isReactWarning' in propsRefGetter) {
    return (element as unknown as { ref?: Ref<T> }).ref;
  }

  const elementRefGetter = Object.getOwnPropertyDescriptor(element, 'ref')?.get;

  if (elementRefGetter && 'isReactWarning' in elementRefGetter) {
    return (element.props as { ref?: Ref<T> }).ref;
  }

  return (element.props as { ref?: Ref<T> }).ref ?? (element as unknown as { ref?: Ref<T> }).ref;
}

export {
  composeRefs,
  getElementRef,
};
