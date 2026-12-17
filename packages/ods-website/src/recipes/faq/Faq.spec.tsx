import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Faq } from './Faq';
import { FaqEntry } from './index';

const items = [
  { answer: 'Answer one', id: 'a', question: 'Question one?' },
  { answer: 'Answer two', id: 'b', question: 'Question two?' },
];

describe('Faq', () => {
  afterEach(cleanup);

  describe('plain', () => {
    it('renders the title as a level 2 heading and one details per item, closed', () => {
      const { container } = render(<Faq items={items} title="Questions" variant="plain" />);

      expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1);
      expect(screen.getByRole('heading', { level: 2, name: 'Questions' })).toBeInTheDocument();

      const details = container.querySelectorAll('details');
      expect(details).toHaveLength(2);
      expect(details[0].querySelector('summary')).toHaveTextContent('Question one?');
      expect(details[1].querySelector('summary')).toHaveTextContent('Question two?');
      expect(details[0]).not.toHaveAttribute('open');
      expect(details[1]).not.toHaveAttribute('open');
    });

    it('renders the item open when asked to', () => {
      const { container } = render(<Faq items={[{ ...items[0], open: true }]} title="Questions" />);

      expect(container.querySelector('details')).toHaveAttribute('open');
    });

    it('calls onToggle with the id and the new state when a details toggles', () => {
      const onToggle = vi.fn();
      const { container } = render(<Faq items={[items[0]]} onToggle={onToggle} title="Questions" />);
      const details = container.querySelector('details') as HTMLDetailsElement;

      details.open = true;
      fireEvent(details, new Event('toggle'));
      expect(onToggle).toHaveBeenLastCalledWith('a', true);

      details.open = false;
      fireEvent(details, new Event('toggle'));
      expect(onToggle).toHaveBeenLastCalledWith('a', false);
    });

    it('puts the data attributes and the extra attributes of an item on its details', () => {
      const { container } = render(
        <Faq
          items={[{ ...items[0], className: 'custom', 'data-aiwf-resolved': 'true', lang: 'fr' }]}
          title="Questions"
        />,
      );

      const details = container.querySelector('details');
      expect(details).toHaveAttribute('data-aiwf-resolved', 'true');
      expect(details).toHaveAttribute('lang', 'fr');
      expect(details).toHaveClass('custom');
    });

    it('keeps the id of an item out of the HTML id of its details', () => {
      const { container } = render(<Faq items={[items[0]]} title="Questions" />);

      expect(container.querySelector('details')).not.toHaveAttribute('id');
    });

    it('does not call onToggle for the toggle a browser fires when an item rendered open is inserted', () => {
      const onToggle = vi.fn();
      const { container } = render(<Faq items={[{ ...items[0], open: true }]} onToggle={onToggle} title="Questions" />);
      const details = container.querySelector('details') as HTMLDetailsElement;

      fireEvent(details, new Event('toggle'));
      expect(onToggle).not.toHaveBeenCalled();

      details.open = false;
      fireEvent(details, new Event('toggle'));
      expect(onToggle).toHaveBeenLastCalledWith('a', false);

      details.open = true;
      fireEvent(details, new Event('toggle'));
      expect(onToggle).toHaveBeenLastCalledWith('a', true);
      expect(onToggle).toHaveBeenCalledTimes(2);
    });

    it('calls onToggle for the first toggle of an item rendered closed', () => {
      const onToggle = vi.fn();
      const { container } = render(<Faq items={[items[0]]} onToggle={onToggle} title="Questions" />);
      const details = container.querySelector('details') as HTMLDetailsElement;

      details.open = true;
      fireEvent(details, new Event('toggle'));
      expect(onToggle).toHaveBeenCalledWith('a', true);
    });

    it('renders every answer of the plain example in the static HTML, without JavaScript', () => {
      const { items: exampleItems, ...props } = FaqEntry.examples.plain;
      const html = renderToStaticMarkup(<Faq {...props} items={exampleItems} />);

      const answers = [
        'Getting started is easy: create an account and follow the guide.',
        'We accept the major credit cards, PayPal and bank transfers.',
        'Yes, you can cancel your subscription at any time from your account settings.',
      ];
      expect(exampleItems).toHaveLength(answers.length);
      expect(html.match(/<details/g)).toHaveLength(answers.length);
      answers.forEach((answer) => {
        expect(html).toContain(answer);
      });
    });

    it('renders the title at the given heading level, and the questions one level below', () => {
      render(<Faq headingLevel={3} items={items} title="Questions" />);

      expect(screen.getByRole('heading', { level: 3, name: 'Questions' })).toBeInTheDocument();
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(2);
    });

    it('renders the questions at the FAQ heading level when there is no title', () => {
      render(<Faq items={items} />);

      expect(screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)).toEqual(['Question one?', 'Question two?']);
      expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    });

    it('renders the questions at the given heading level when there is no title', () => {
      render(<Faq headingLevel={3} items={items} variant="framed" />);

      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    });

    it('renders the title with no details when there are no items', () => {
      const { container } = render(<Faq items={[]} title="Questions" />);

      expect(screen.getByRole('heading', { level: 2, name: 'Questions' })).toBeInTheDocument();
      expect(container.querySelector('details')).toBeNull();
    });

    it('behaves as plain when no variant is given', () => {
      const { container } = render(<Faq items={items} title="Questions" />);

      expect(container.querySelectorAll('details')).toHaveLength(2);
      expect(container.querySelector('aside')).toBeNull();
    });
  });

  // The aside is not a landmark: unnamed, inside the section, browsers expose it as a generic element. jsdom maps
  // every aside to the complementary role, so the specs read the element, not the role.
  describe('framed', () => {
    it('renders the aside in an aside element, after the questions', () => {
      const { container } = render(<Faq aside={<p>help</p>} items={items} title="Questions" variant="framed" />);

      const aside = container.querySelector('aside');
      expect(aside).toHaveTextContent('help');
      expect(container.querySelector('details')?.compareDocumentPosition(aside as Node)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    });

    it('renders no aside element without an aside', () => {
      const { container } = render(<Faq items={items} title="Questions" variant="framed" />);

      expect(container.querySelector('aside')).toBeNull();
    });
  });

  describe('FaqEntry', () => {
    it('has one example per variant, with three items each', () => {
      expect(FaqEntry.examples.plain.items).toHaveLength(3);
      expect(FaqEntry.examples.framed.items).toHaveLength(3);
      expect(FaqEntry.metadata.variants.map((variant) => variant.name)).toEqual(['plain', 'framed']);
    });
  });
});
