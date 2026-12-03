type EventHandler<Event> = (event: Event) => void;

/**
 * Run the integrator handler first, then the component one unless the integrator prevented the
 * default: the component keeps its behavior and the integrator can still opt out of it.
 */
function composeEventHandlers<Event>(integratorHandler: EventHandler<Event> | undefined, componentHandler: EventHandler<Event>): EventHandler<Event> {
  return (event: Event): void => {
    integratorHandler?.(event);

    // A handler called without an event, as some child components do, cannot prevent anything.
    if (!(event as { defaultPrevented?: boolean } | undefined)?.defaultPrevented) {
      componentHandler(event);
    }
  };
}

export {
  composeEventHandlers,
  type EventHandler,
};
