import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BADGE_SIZE, BADGE_STATUS, Badge } from '../../../ods-react/src/components/badge/src';
import { Command, CommandContent, CommandEmpty, CommandFilter, CommandGroup, CommandList, CommandOption } from '../../../ods-react/src/components/command/src';
import { ICON_NAME, Icon } from '../../../ods-react/src/components/icon/src';
import { type NavPage, flattenPages } from '../nav/model';
import { loadSearchIndex, searchDocs, type SearchHit, tokenize } from './search';

/* Global search — our own Command component (the palette pattern it was
   built for), controlled so selecting an entry closes it, bound to ⌘K.
   The filter is CONTROLLED (query state below), which turns the Command's
   own matching off: page entries are matched on title + section trail +
   status badge label ("new" lists the new pages) here,
   and a full-text pass over the whole documentation corpus (lazy-loaded
   index, see search.ts) fills the "In the docs" group for everything the
   titles alone can't answer. */

const GROUPS: { heading: string, kinds: NavPage['kind'][] }[] = [
  { heading: 'Components', kinds: ['component'] },
  { heading: 'Guides', kinds: ['guide'] },
  { heading: 'Tools', kinds: ['tool'] },
  { heading: 'Recipes', kinds: ['recipe'] },
  { heading: 'Website', kinds: ['website-component', 'website-recipe'] },
  { heading: 'Helpers', kinds: ['helper'] },
];

type SearchPage = ReturnType<typeof flattenPages>[number];

/* Opened without a query, the palette leads with where a newcomer starts, before the 58 components. */
const START_HERE = ['guides/get-started', 'tools/component-gallery', 'guides/design-tokens', 'guides/whats-new'];

const BADGES = {
  beta: { label: 'Beta', status: BADGE_STATUS.beta },
  deprecated: { label: 'Deprecated', status: BADGE_STATUS.warning },
  new: { label: 'New', status: BADGE_STATUS.new },
} as const;

/* The matched terms, bolded inside the snippet. */
const HighlightedSnippet = ({ query, text }: { query: string, text: string }) => {
  const terms = tokenize(query);
  if (terms.length === 0) {
    return <>{ text }</>;
  }
  const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return (
    <>
      { /* split with a capturing group: captures land on odd indexes */ }
      { text.split(pattern).map((part, index) => (
        index % 2 === 1
          ? <mark className="shell__search-mark" key={ index }>{ part }</mark>
          : <span key={ index }>{ part }</span>
      )) }
    </>
  );
};

// Hidden pages stay reachable by URL, but out of the results.
const HIDDEN_PATHS = new Set(flattenPages().filter((page) => page.hidden).map((page) => page.path));

const SearchCommand = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [docHits, setDocHits] = useState<SearchHit[]>([]);
  const navigate = useNavigate();
  const pages = flattenPages().filter((page) => !page.hidden);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Full-text pass: only from 3 typed characters, so the index (a few
  // hundred KB, fetched once) is never loaded for a glance at the palette.
  useEffect(() => {
    const wanted = query.trim();
    if (wanted.length < 3) {
      setDocHits([]);
      return;
    }
    let stale = false;
    loadSearchIndex().then((index) => {
      if (!stale) {
        setDocHits(searchDocs(index.filter((entry) => !HIDDEN_PATHS.has(entry.r.split('#')[0])), wanted));
      }
    });
    return () => {
      stale = true;
    };
  }, [query]);

  // Selecting a result closes the palette through setOpen, not onOpenChange:
  // reset the query on any close so ⌘K reopens on an empty filter.
  useEffect(() => {
    if (!open) {
      setQuery('');
    }
  }, [open]);

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  // Content hits carry the query terms in the router state: the landing page
  // flash-highlights them (searchHighlight.ts) so the eye finds the match.
  const goToHit = (hit: SearchHit) => {
    const terms = tokenize(query);
    navigate(hit.route, { state: { highlight: terms } });
    setOpen(false);
  };

  const needle = query.trim().toLowerCase();
  const pageMatches = (page: SearchPage): boolean => !needle
    || [page.title, page.section, page.badge && BADGES[page.badge].label].filter(Boolean).join(' ').toLowerCase().includes(needle);
  const startHere = needle ? [] : START_HERE.map((id) => pages.find((page) => page.id === id)).filter((page): page is SearchPage => !!page);
  const groups = [
    { heading: 'Start here', items: startHere },
    ...GROUPS.map(({ heading, kinds }) => ({
      heading,
      items: pages.filter((page) => kinds.includes(page.kind) && pageMatches(page) && !startHere.includes(page)),
    })),
  ].filter((group) => group.items.length > 0);
  // A page already listed by title above is not repeated as a content hit,
  // whatever its #section: routes are compared without the hash.
  const shownPaths = new Set(groups.flatMap((group) => group.items.map((page) => page.path)));
  const contentHits = docHits.filter((hit) => !shownPaths.has(hit.route.split('#')[0]));
  const resultCount = groups.reduce((total, group) => total + group.items.length, 0) + contentHits.length;

  return (
    <Command
      onOpenChange={ ({ open: value }) => setOpen(value) }
      open={ open }>
      <CommandContent aria-label="Search the documentation">
        <CommandFilter
          aria-label="Search"
          onChange={ (e) => setQuery(e.target.value) }
          placeholder="Search the documentation…"
          value={ query } />
        { /* Screen readers hear the result count settle, the full-text group
             included (it lands asynchronously, after the index fetch). */ }
        <span aria-live="polite" className="sr-only">
          { needle ? `${resultCount} result${resultCount === 1 ? '' : 's'}` : '' }
        </span>
        <CommandList aria-label="Results">
          { groups.map(({ heading, items }) => (
            <CommandGroup heading={ heading } key={ heading }>
              { items.map((page) => {
                const badge = page.badge ? BADGES[page.badge] : undefined;
                // the group heading already says it: only deeper trails add context
                const hint = page.section !== heading ? page.section : undefined;
                return (
                  <CommandOption key={ page.id } onSelect={ () => go(page.path) }>
                    <span className="shell__search-option">
                      <Icon className="shell__search-option-icon" name={ page.icon } />
                      <span>{ page.title }</span>
                      { badge && <Badge size={ BADGE_SIZE.sm } status={ badge.status }>{ badge.label }</Badge> }
                      { hint && <span className="shell__search-option-hint">{ hint }</span> }
                    </span>
                  </CommandOption>
                );
              }) }
            </CommandGroup>
          )) }
          { contentHits.length > 0 && (
            <CommandGroup heading="In the docs">
              { contentHits.map((hit) => (
                <CommandOption key={ `doc:${hit.route}:${hit.section}` } onSelect={ () => goToHit(hit) }>
                  <span className="shell__search-option shell__search-option--content">
                    <Icon className="shell__search-option-icon" name={ ICON_NAME.magnifyingGlass } />
                    <span>{ hit.title }</span>
                    <span className="shell__search-option-hint">{ hit.section }</span>
                    { hit.snippet && (
                      <span className="shell__search-snippet">
                        <HighlightedSnippet query={ query } text={ hit.snippet } />
                      </span>
                    ) }
                  </span>
                </CommandOption>
              )) }
            </CommandGroup>
          ) }
          { groups.length === 0 && contentHits.length === 0 && <CommandEmpty>No result.</CommandEmpty> }
        </CommandList>
      </CommandContent>
    </Command>
  );
};

export { SearchCommand };
