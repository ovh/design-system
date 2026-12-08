/**
 * @jest-environment jsdom
 */
import { focusTarget } from '../../src/controller/skip-link';

describe('SkipLink controller', () => {
  describe('focusTarget', () => {
    const FOCUSED_CLASS = 'focused';
    let scrollIntoView: jest.Mock;

    function createLink(href: string): HTMLAnchorElement {
      const link = document.createElement('a');
      link.setAttribute('href', href);
      document.body.append(link);
      return link;
    }

    beforeEach(() => {
      document.body.innerHTML = `
        <main id="region">Region</main>
        <section id="focusable-region" tabindex="-1">Focusable region</section>
        <input id="input" />
        <button disabled id="disabled">Disabled</button>
      `;
      // jsdom has no layout, so no scrollIntoView.
      scrollIntoView = jest.fn();
      Element.prototype.scrollIntoView = scrollIntoView;
    });

    it('should not handle a link that is not an anchor to an element of the page', () => {
      expect(focusTarget(createLink('/page'), FOCUSED_CLASS)).toBe(false);
      expect(focusTarget(createLink('#'), FOCUSED_CLASS)).toBe(false);
      expect(focusTarget(createLink('#missing'), FOCUSED_CLASS)).toBe(false);
      expect(scrollIntoView).not.toHaveBeenCalled();
    });

    it('should focus a region for this visit only, then scroll its start into view', () => {
      const region = document.getElementById('region')!;
      const focus = jest.spyOn(region, 'focus');

      expect(focusTarget(createLink('#region'), FOCUSED_CLASS)).toBe(true);
      expect(focus).toHaveBeenCalledWith({ preventScroll: true });
      expect(document.activeElement).toBe(region);
      expect(region.getAttribute('tabindex')).toBe('-1');
      expect(region.classList.contains(FOCUSED_CLASS)).toBe(true);
      expect(scrollIntoView).toHaveBeenCalledWith({ block: 'start' });

      region.blur();

      expect(region.hasAttribute('tabindex')).toBe(false);
      expect(region.classList.contains(FOCUSED_CLASS)).toBe(false);
    });

    it('should keep the tabindex of a region that already had one', () => {
      const region = document.getElementById('focusable-region')!;

      expect(focusTarget(createLink('#focusable-region'), FOCUSED_CLASS)).toBe(true);
      expect(region.classList.contains(FOCUSED_CLASS)).toBe(true);

      region.blur();

      expect(region.getAttribute('tabindex')).toBe('-1');
      expect(region.classList.contains(FOCUSED_CLASS)).toBe(false);
    });

    it('should focus a focusable target as it is', () => {
      const input = document.getElementById('input')!;

      expect(focusTarget(createLink('#input'), FOCUSED_CLASS)).toBe(true);
      expect(document.activeElement).toBe(input);
      expect(input.hasAttribute('tabindex')).toBe(false);
      expect(input.classList.contains(FOCUSED_CLASS)).toBe(false);
    });

    it('should let a target that cannot take the focus be', () => {
      expect(focusTarget(createLink('#disabled'), FOCUSED_CLASS)).toBe(false);
      expect(document.activeElement).toBe(document.body);
      expect(scrollIntoView).not.toHaveBeenCalled();
    });
  });
});
