import { type JSX } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { BADGE_SIZE, BADGE_STATUS, Badge } from '../../../ods';
import styles from './recipeTags.module.css';

const GALLERY_PATH = '/recipes/components';
const TAGS_PARAM = 'tags';
/* Tags whose label is not the tag with a capital letter. */
const TAG_LABELS: Record<string, string> = { ai: 'AI' };

const tagLabel = (tag: string): string => TAG_LABELS[tag] ?? `${tag.charAt(0).toUpperCase()}${tag.slice(1)}`;

/* The gallery showing the recipes that carry this tag. */
const galleryTagPath = (tag: string): string => `${GALLERY_PATH}?${new URLSearchParams({ [TAGS_PARAM]: tag })}`;

/* The tags of a recipe, each a link to the gallery filtered on it. */
const RecipeTags = ({ tags }: { tags: string[] }): JSX.Element | null => {
  if (!tags.length) {
    return null;
  }

  return (
    <ul aria-label="Tags" className={ styles['recipe-tags'] }>
      { tags.map((tag) => (
        <li key={ tag }>
          <RouterLink aria-label={ `Recipes tagged ${tagLabel(tag)}` } className={ styles['recipe-tags__link'] } to={ galleryTagPath(tag) }>
            <Badge size={ BADGE_SIZE.sm } status={ BADGE_STATUS.neutral }>{ tagLabel(tag) }</Badge>
          </RouterLink>
        </li>
      )) }
    </ul>
  );
};

export { RecipeTags, TAGS_PARAM, tagLabel };
