import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Hero } from './Hero';
import { HeroEntry } from './index';

const media = { alt: 'A diagram of the service', src: 'diagram.png' };
const primaryAction = { href: '/start', label: 'Get started' };
const secondaryAction = { href: '/learn', label: 'Learn more' };
const features = ['Dedicated hardware', 'Unlimited traffic', 'Free backup'];

describe('Hero', () => {
  afterEach(cleanup);

  describe('split', () => {
    it('renders one level 1 heading with the title, an eyebrow that is not a heading, two links, the list and the image', () => {
      const { container } = render(
        <Hero
          eyebrow="Dedicated servers"
          features={features}
          media={{ ...media, 'data-dam-id': '7' }}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          title="Choose the right server"
          variant="split"
        />,
      );

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getByRole('heading', { level: 1, name: 'Choose the right server' })).toBeInTheDocument();
      expect(screen.getByText('Dedicated servers').tagName).toBe('P');
      expect(screen.queryByRole('heading', { name: 'Dedicated servers' })).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '/start');
      expect(screen.getByRole('link', { name: 'Learn more' })).toHaveAttribute('href', '/learn');
      expect(container.querySelectorAll('ul > li')).toHaveLength(3);
      expect(screen.getByRole('img')).toHaveAttribute('alt', 'A diagram of the service');
    });

    it('renders only the title when it is the only prop given', () => {
      const { container } = render(<Hero title="Choose the right server" variant="split" />);

      expect(screen.getByRole('heading', { level: 1, name: 'Choose the right server' })).toBeInTheDocument();
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
      expect(container.querySelector('ul')).toBeNull();
      expect(container.querySelector('p')).toBeNull();
    });

    it('renders the title as a level 2 heading and no level 1 heading when headingLevel is 2', () => {
      render(<Hero headingLevel={2} title="Choose the right server" variant="split" />);

      expect(screen.getByRole('heading', { level: 2, name: 'Choose the right server' })).toBeInTheDocument();
      expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    });

    it('renders the breadcrumb slot before the heading', () => {
      render(
        <Hero
          breadcrumb={<nav aria-label="Breadcrumb" />}
          title="Choose the right server"
          variant="split"
        />,
      );

      const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
      const heading = screen.getByRole('heading', { level: 1 });
      expect(breadcrumb.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('puts the breadcrumb in the breadcrumb slot, which gives it the on-brand colours', () => {
      render(
        <Hero
          breadcrumb={<nav aria-label="Breadcrumb" />}
          title="Choose the right server"
          variant="split"
        />,
      );

      expect(screen.getByRole('navigation', { name: 'Breadcrumb' }).parentElement).toHaveClass('hero__breadcrumb');
    });

    it('behaves as split when no variant is given', () => {
      const { container } = render(<Hero media={media} title="Choose the right server" />);

      expect(container.firstElementChild).toHaveClass('hero');
      expect(container.firstElementChild).not.toHaveClass('hero-card');
      expect(screen.getByRole('img')).toBeInTheDocument();
    });

    it('puts the data attributes of the primary action on its link', () => {
      render(
        <Hero
          primaryAction={{ ...primaryAction, 'data-tc-clic': 'hero' }}
          title="Choose the right server"
          variant="split"
        />,
      );

      expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute('data-tc-clic', 'hero');
    });

    it('puts the data attributes of the media on the image', () => {
      const { container } = render(
        <Hero media={{ ...media, 'data-dam-id': '7' }} title="Choose the right server" variant="split" />,
      );

      expect(container.querySelector('img')).toHaveAttribute('data-dam-id', '7');
    });

    it('loads the media eagerly, as it sits above the fold', () => {
      const { container } = render(<Hero media={media} title="Choose the right server" variant="split" />);

      expect(container.querySelector('img')).toHaveAttribute('loading', 'eager');
    });

    it('lets the media object override the loading of the media', () => {
      const { container } = render(
        <Hero media={{ ...media, loading: 'lazy' }} title="Choose the right server" variant="split" />,
      );

      expect(container.querySelector('img')).toHaveAttribute('loading', 'lazy');
    });

    it('renders every feature, even two with the same text', () => {
      render(<Hero features={['Fast', 'Fast']} title="Choose the right server" variant="split" />);

      expect(screen.getAllByText('Fast')).toHaveLength(2);
    });
  });

  describe('card', () => {
    it('loads the media eagerly, as it sits above the fold', () => {
      const { container } = render(<Hero media={media} title="Choose the right server" variant="card" />);

      expect(container.querySelector('img')).toHaveAttribute('loading', 'eager');
    });

    it('renders the badge text', () => {
      render(<Hero badge="Case study" title="Choose the right server" variant="card" />);

      expect(screen.getByText('Case study')).toBeInTheDocument();
    });

    it('adds the description aside modifier with descriptionPlacement aside', () => {
      const { container } = render(
        <Hero
          descriptionPlacement="aside"
          description="A short description"
          title="Choose the right server"
          variant="card"
        />,
      );

      expect(container.firstElementChild).toHaveClass('hero-card--description-aside');
      expect(screen.getByText('A short description')).toBeInTheDocument();
    });

    it('keeps the description in the content by default, without the aside modifier', () => {
      const { container } = render(
        <Hero description="A short description" title="Choose the right server" variant="card" />,
      );

      expect(container.firstElementChild).not.toHaveClass('hero-card--description-aside');
    });

    it('renders no image without media', () => {
      render(<Hero title="Choose the right server" variant="card" />);

      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });
  });

  describe('search', () => {
    const searchProps = {
      action: '/search',
      searchLabel: 'Search a domain',
      submitLabel: 'Search',
      title: 'Find your domain',
      variant: 'search' as const,
    };

    it('renders a search landmark with a textbox and a button, both named', () => {
      render(<Hero {...searchProps} />);

      const search = screen.getByRole('search', { name: 'Search a domain' });
      expect(search).toContainElement(screen.getByRole('textbox', { name: 'Search a domain' }));
      expect(search).toContainElement(screen.getByRole('button', { name: 'Search' }));
    });

    it('renders a GET form with the action, and the input named q by default', () => {
      render(<Hero {...searchProps} />);

      const form = screen.getByRole('search');
      expect(form.tagName).toBe('FORM');
      expect(form).toHaveAttribute('action', '/search');
      expect(form).toHaveAttribute('method', 'get');
      expect(screen.getByRole('textbox', { name: 'Search a domain' })).toHaveAttribute('name', 'q');
    });

    it('shows the label above the field, and no placeholder when none is given', () => {
      render(<Hero {...searchProps} />);

      // jsdom computes no clip, so toBeVisible() would pass inside VisuallyHidden too: the label must not be in it.
      const label = screen.getByText('Search a domain', { selector: 'label' });
      expect(label).toBeVisible();
      expect(label.closest('[data-ods="visually-hidden"]')).toBeNull();
      expect(screen.getByRole('textbox', { name: 'Search a domain' })).not.toHaveAttribute('placeholder');
    });

    it('shows the placeholder when given', () => {
      render(<Hero {...searchProps} searchPlaceholder="example.com" />);

      expect(screen.getByRole('textbox', { name: 'Search a domain' })).toHaveAttribute('placeholder', 'example.com');
    });

    it('names the input with inputName when given', () => {
      render(<Hero {...searchProps} inputName="domain" />);

      expect(screen.getByRole('textbox', { name: 'Search a domain' })).toHaveAttribute('name', 'domain');
    });

    it('calls onSearch with the trimmed query once and prevents the default submit', () => {
      const onSearch = vi.fn();
      render(<Hero {...searchProps} onSearch={onSearch} searchPlaceholder="example.com" />);

      fireEvent.change(screen.getByRole('textbox', { name: 'Search a domain' }), { target: { value: '  example.com ' } });
      const notPrevented = fireEvent.submit(screen.getByRole('search'));

      expect(onSearch).toHaveBeenCalledTimes(1);
      expect(onSearch).toHaveBeenCalledWith('example.com');
      expect(notPrevented).toBe(false);
    });

    it('calls onSearch with an empty query when the field is empty', () => {
      const onSearch = vi.fn();
      render(<Hero {...searchProps} onSearch={onSearch} />);

      fireEvent.submit(screen.getByRole('search'));

      expect(onSearch).toHaveBeenCalledWith('');
    });

    it('does not prevent the default submit without onSearch', () => {
      render(<Hero {...searchProps} />);

      const notPrevented = fireEvent.submit(screen.getByRole('search'));

      expect(notPrevented).toBe(true);
    });
  });

  describe('HeroEntry', () => {
    it('has one example per variant, named after the variant, and the three variants', () => {
      expect(Object.keys(HeroEntry.examples)).toEqual(['card', 'search', 'split']);
      expect(HeroEntry.metadata.variants.map((variant) => variant.name)).toEqual(['split', 'card', 'search']);
      expect(HeroEntry.metadata.reactTag).toBe('Hero');
    });

    it('renders every example in the static HTML, without JavaScript', () => {
      Object.values(HeroEntry.examples).forEach((props) => {
        const html = renderToStaticMarkup(<Hero {...props} />);

        expect(html).toContain(`<h${props.headingLevel ?? 1}`);
      });
    });

    it('renders the search form with its method, action and named input, and the data attribute of the media', () => {
      const html = renderToStaticMarkup(
        <Hero
          action="/search"
          inputName="query"
          media={{ alt: 'A domain', 'data-dam-id': '7', src: 'domain.png' }}
          searchLabel="Search for a domain"
          submitLabel="Search"
          title="Find your domain"
          variant="search"
        />,
      );

      expect(html).toMatch(/<form[^>]* method="get"/);
      expect(html).toContain('action="/search"');
      expect(html).toMatch(/<input[^>]* name="query"/);
      expect(html).toContain('data-dam-id="7"');
    });
  });
});
