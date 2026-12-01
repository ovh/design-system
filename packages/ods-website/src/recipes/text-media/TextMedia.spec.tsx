import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TextMedia } from './TextMedia';
import { TextMediaEntry } from './index';

const media = { alt: 'A diagram of the sync', src: 'diagram.png' };
const primaryAction = { href: '/start', label: 'Get started' };
const secondaryAction = { href: '/learn', label: 'Learn more' };

describe('TextMedia', () => {
  afterEach(cleanup);

  describe('split', () => {
    it('renders the title as a level 2 heading and the media with its src and alt', () => {
      render(<TextMedia media={media} title="Keep every device in sync" variant="split" />);

      expect(screen.getByRole('heading', { level: 2, name: 'Keep every device in sync' })).toBeInTheDocument();
      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('src', 'diagram.png');
      expect(image).toHaveAttribute('alt', 'A diagram of the sync');
    });

    it('renders both actions as links with their href, and calls the primary onClick', () => {
      const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
      render(
        <TextMedia
          media={media}
          primaryAction={{ ...primaryAction, onClick }}
          secondaryAction={secondaryAction}
          title="Keep every device in sync"
          variant="split"
        />,
      );

      const primary = screen.getByRole('link', { name: 'Get started' });
      expect(primary).toHaveAttribute('href', '/start');
      expect(screen.getByRole('link', { name: 'Learn more' })).toHaveAttribute('href', '/learn');

      fireEvent.click(primary);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('renders no list, no link, and exactly two child columns without badges, description and actions', () => {
      const { container } = render(<TextMedia media={media} title="Keep every device in sync" variant="split" />);
      const root = container.firstElementChild as HTMLElement;

      expect(root.children).toHaveLength(2);
      expect(container.querySelector('ul')).toBeNull();
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('renders the badges as a list and the description after the title', () => {
      const { container } = render(
        <TextMedia
          badges={['Push email', 'Real-time']}
          description={<p>Some text</p>}
          media={media}
          title="Keep every device in sync"
          variant="split"
        />,
      );

      expect(container.querySelectorAll('ul > li')).toHaveLength(2);
      expect(screen.getByText('Push email')).toBeInTheDocument();
      expect(screen.getByText('Some text')).toBeInTheDocument();
    });

    it('puts the media column modifier on the root when mediaPosition is start, and not by default', () => {
      const { container, unmount } = render(
        <TextMedia media={media} mediaPosition="start" title="Title" variant="split" />,
      );

      expect(container.firstElementChild).toHaveClass('text-media--media-start');
      unmount();

      const { container: defaultContainer } = render(<TextMedia media={media} title="Title" variant="split" />);

      expect(defaultContainer.firstElementChild).not.toHaveClass('text-media--media-start');
    });

    it('adds the decorative modifier when surface is decorative', () => {
      const { container } = render(<TextMedia media={media} surface="decorative" title="Title" variant="split" />);

      expect(container.firstElementChild).toHaveClass('text-media--decorative');
    });

    it('behaves as split when no variant is given', () => {
      const { container } = render(<TextMedia media={media} title="Title" />);

      expect(container.firstElementChild).toHaveClass('text-media');
      expect(container.firstElementChild).not.toHaveClass('text-media-stacked');
      expect(container.firstElementChild?.children).toHaveLength(2);
    });
  });

  describe('stacked', () => {
    it('renders no link, even when the props of another variant are given', () => {
      // The actions belong to the split variant: they are passed to the stacked render on purpose.
      const splitOnlyProps = { primaryAction, secondaryAction };
      render(<TextMedia {...splitOnlyProps} media={media} title="Case study" variant="stacked" />);

      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('puts the image before the heading when mediaPosition is top', () => {
      render(<TextMedia media={media} mediaPosition="top" title="Case study" variant="stacked" />);

      const image = screen.getByRole('img');
      const heading = screen.getByRole('heading', { level: 2, name: 'Case study' });
      expect(image.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('puts the image after the heading by default', () => {
      render(<TextMedia media={media} title="Case study" variant="stacked" />);

      const image = screen.getByRole('img');
      const heading = screen.getByRole('heading', { level: 2, name: 'Case study' });
      expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('adds the 16:9 ratio modifier with mediaRatio 16/9, and none by default', () => {
      const { container, unmount } = render(
        <TextMedia media={media} mediaRatio="16/9" title="Case study" variant="stacked" />,
      );

      expect(container.firstElementChild).toHaveClass('text-media-stacked--ratio-16-9');
      unmount();

      const { container: defaultContainer } = render(<TextMedia media={media} title="Case study" variant="stacked" />);

      expect(defaultContainer.firstElementChild).not.toHaveClass('text-media-stacked--ratio-16-9');
    });
  });

  it('renders an empty alt as alt="" on the image, never without the attribute', () => {
    const { container } = render(<TextMedia media={{ alt: '', src: 'decor.png' }} title="Title" />);

    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('forwards the data attributes and rel of the primary action to its link', () => {
    render(
      <TextMedia
        media={media}
        primaryAction={{ 'data-tc-clic': 'x', href: '/start', label: 'Get started', rel: 'nofollow' }}
        title="Title"
      />,
    );

    const link = screen.getByRole('link', { name: 'Get started' });
    expect(link).toHaveAttribute('data-tc-clic', 'x');
    expect(link).toHaveAttribute('rel', 'nofollow');
  });

  it('forwards the data attributes and the loading of the media to the image', () => {
    const { container } = render(
      <TextMedia
        media={{ alt: 'A diagram', 'data-dam-id': '7', loading: 'lazy', src: 'diagram.png' }}
        title="Title"
      />,
    );

    const image = container.querySelector('img');
    expect(image).toHaveAttribute('data-dam-id', '7');
    expect(image).toHaveAttribute('loading', 'lazy');
  });

  it('loads the media lazily by default', () => {
    const { container } = render(<TextMedia media={media} title="Title" />);

    expect(container.querySelector('img')).toHaveAttribute('loading', 'lazy');
  });

  describe('TextMediaEntry', () => {
    it('has one example per variant, named after the variant', () => {
      expect(Object.keys(TextMediaEntry.examples)).toEqual(['split', 'stacked']);
      expect(TextMediaEntry.metadata.variants.map((variant) => variant.name)).toEqual(['split', 'stacked']);
      expect(TextMediaEntry.metadata.reactTag).toBe('TextMedia');
    });

    it('renders every example in the static HTML, without JavaScript', () => {
      Object.values(TextMediaEntry.examples).forEach((props) => {
        const html = renderToStaticMarkup(<TextMedia {...props} />);

        expect(html).toContain('<img');
        expect(html).toContain('<h2');
      });
    });
  });
});
