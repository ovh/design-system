import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RichText } from './RichText';

describe('RichText', () => {
  it('renders the html it is given', () => {
    render(<RichText html="<p>Hello <a href='/x'>link</a></p>" />);

    expect(screen.getByRole('link', { name: 'link' })).toHaveAttribute('href', '/x');
  });

  it('adds the given class name next to its own', () => {
    const { container } = render(<RichText className="extra" html="<p>a</p>" />);

    expect(container.firstElementChild).toHaveClass('extra');
    expect(container.firstElementChild?.classList.length).toBe(2);
  });

  it('renders a span when asked, so it can sit inside a heading', () => {
    const { container } = render(
      <h2>
        <RichText as="span" html="<em>a</em>" />
      </h2>,
    );

    expect(container.querySelector('h2 > span.rich-text > em')).not.toBeNull();
  });

  it('marks its root as a rich text, which the slots of the hero read to give it the on-brand colours', () => {
    const { container } = render(<RichText html="<p>a</p>" />);

    expect(container.firstElementChild).toHaveAttribute('data-website', 'rich-text');
  });

  it('renders a div by default', () => {
    const { container } = render(<RichText html="<p>a</p>" />);

    expect(container.firstElementChild?.tagName).toBe('DIV');
  });

  it('renders an empty container for an empty string', () => {
    const { container } = render(<RichText html="" />);

    expect(container.firstElementChild).toBeEmptyDOMElement();
  });
});
