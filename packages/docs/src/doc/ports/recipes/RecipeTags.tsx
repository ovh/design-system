import { type JSX } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { BADGE_SIZE, BADGE_STATUS, Badge } from '../../../ods';
import { galleryTagPath, tagLabel } from './galleryTag';
import styles from './recipeTags.module.css';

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

export { RecipeTags };
