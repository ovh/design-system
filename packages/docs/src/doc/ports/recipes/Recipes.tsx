import odsRecipeJson from '@ovhcloud/ods-recipes/json';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ICON_NAME } from '../../../../../ods-react/src/components/icon/src';
import { MESSAGE_STATUS, Message, MessageBody, MessageIcon } from '../../../../../ods-react/src/components/message/src';
import { GalleryToolbar } from '../../../componentGallery/GalleryToolbar';
import { RecipeCard, type Recipe } from './RecipeCard';
import styles from './recipes.module.css';

const GALLERY_PATH = '/recipes/components';
const TAGS_PARAM = 'tags';
/* Tags whose label is not the tag with a capital letter. */
const TAG_LABELS: Record<string, string> = { ai: 'AI' };

const tagLabel = (tag: string): string => TAG_LABELS[tag] ?? `${tag.charAt(0).toUpperCase()}${tag.slice(1)}`;

/* The gallery showing the recipes that carry this tag. */
const galleryTagPath = (tag: string): string => `${GALLERY_PATH}?${new URLSearchParams({ [TAGS_PARAM]: tag })}`;

interface RecipeEntry {
  key: string;
  recipe: Recipe;
}

/* Searchable grid of ready-to-use UI patterns, from @ovhcloud/ods-recipes. The gallery filters on
   the tags the recipes declare and keeps the selection in the URL (the "tags" parameter, a comma-separated list), so that a set of
   recipes is a link. */
const Recipes = ({ component, searchable = false }: { component?: string, searchable?: boolean }) => {
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  /* The URL is read once mounted: the pre-rendered HTML is the gallery without a filter, and the
     hydration must render the same, whatever the URL holds. */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const entries = useMemo((): RecipeEntry[] => {
    const map = odsRecipeJson.component as Record<string, Recipe>;
    const keys = (odsRecipeJson.list?.components ?? []) as string[];
    return keys
      .filter((key) => map[key])
      .map((key) => ({ key, recipe: map[key] }))
      .filter(({ recipe }) => !component || (recipe.odsComponents?.indexOf(component) ?? -1) > -1);
  }, [component]);

  const tagItems = useMemo(
    () => [...new Set(entries.flatMap((entry) => entry.recipe.tags ?? []))]
      .sort((a, b) => a.localeCompare(b))
      .map((tag) => ({ label: tagLabel(tag), value: tag })),
    [entries],
  );

  /* Only the gallery reads the URL: the related recipes of a component page are never filtered.
     A tag no recipe declares (mistyped, or removed since the link was made) is ignored. */
  const tagsParam = searchable && mounted ? searchParams.get(TAGS_PARAM) ?? '' : '';
  const tags = useMemo(
    () => [...new Set(tagsParam.split(','))].filter((tag) => tagItems.some((item) => item.value === tag)),
    [tagItems, tagsParam],
  );

  /* Applied at once (flushSync): left to the router's transition, a "back" pressed right after a
     selection would skip the render of that selection, and the filter would keep showing a tag
     the URL no longer has. */
  const setTags = (selected: string[]): void => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (selected.length) {
        next.set(TAGS_PARAM, selected.join(','));
      } else {
        next.delete(TAGS_PARAM);
      }
      return next;
    }, { flushSync: true });
  };

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return entries
      .filter(({ recipe }) => tags.every((tag) => recipe.tags?.includes(tag)))
      .filter(({ recipe }) => !term || recipe.name.toLowerCase().includes(term) || recipe.tags?.some((tag) => tag.toLowerCase().includes(term)));
  }, [entries, search, tags]);

  if (!entries.length) {
    return <p>No recipe defined for now.</p>;
  }

  return (
    <div className={ styles.recipes }>
      { searchable && (
        <GalleryToolbar
          categories={ tags }
          categoryItems={ tagItems }
          categoryLabel="Filter by tag"
          categoryPlaceholder="Match all tags"
          filter={ search }
          noun="recipes"
          onCategoriesChange={ setTags }
          onFilterChange={ setSearch }
          shown={ filtered.length }
          total={ entries.length } />
      ) }

      <div className={ component ? `${styles['recipes__grid']} ${styles['recipes__grid--related']}` : styles['recipes__grid'] }>
        { filtered.length > 0 ? (
          filtered.map(({ key, recipe }) => (
            <RecipeCard key={ key } level={ component ? 3 : 2 } path={ `/recipes/${key}` } recipe={ recipe } />
          ))
        ) : (
          <Message className={ styles['recipes__grid__empty'] } status={ MESSAGE_STATUS.information } dismissible={ false }>
            <MessageIcon name={ ICON_NAME.circleInfo } />
            <MessageBody>No recipe matches your filters</MessageBody>
          </Message>
        ) }
      </div>
    </div>
  );
};

/* Whether any recipe uses this component (PascalCase React name) — lets a
   caller hide an empty "Recipes" section. */
function hasRecipesFor(component: string): boolean {
  const map = odsRecipeJson.component as Record<string, Recipe>;
  const keys = (odsRecipeJson.list?.components ?? []) as string[];
  return keys.some((key) => (map[key]?.odsComponents ?? []).includes(component));
}

export { Recipes, hasRecipesFor, tagLabel };
