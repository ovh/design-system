/* Moves the focus to the element the link points to, and returns whether it did, so that the
   link only cancels its own navigation then. A hash router would read '#main' as a route. */
function focusTarget(link: HTMLAnchorElement, focusedClassName: string): boolean {
  const id = link.getAttribute('href')?.match(/^#(.+)$/)?.[1];
  const target = id ? link.ownerDocument.getElementById(id) : null;

  if (!target) {
    return false;
  }

  // Out of the Tab sequence, like a main or a heading: the target takes the focus for this visit
  // only, without a focus ring around the whole region.
  const isRegion = target.tabIndex < 0;
  const addsTabIndex = isRegion && !target.hasAttribute('tabindex');

  const restore = (): void => {
    target.classList.remove(focusedClassName);

    if (addsTabIndex) {
      target.removeAttribute('tabindex');
    }
  };

  if (addsTabIndex) {
    target.setAttribute('tabindex', '-1');
  }

  if (isRegion) {
    target.classList.add(focusedClassName);
  }

  target.focus({ preventScroll: true });

  if (link.ownerDocument.activeElement !== target) {
    restore();
    return false;
  }

  if (isRegion) {
    target.addEventListener('blur', restore, { once: true });
  }

  // As the native navigation does: focus() alone leaves a region taller than the screen half
  // scrolled, and ignores the scroll-padding-top of a sticky header.
  target.scrollIntoView({ block: 'start' });

  return true;
}

export {
  focusTarget,
};
