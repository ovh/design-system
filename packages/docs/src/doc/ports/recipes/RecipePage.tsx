import odsRecipeJson from '@ovhcloud/ods-recipes/json';
import { DocArticle } from '../../DocArticle';
import { Heading } from '../../Heading';
import { type Recipe, RecipePreview, RecipeSource } from './RecipeCard';
import { ComponentsUsed, RecipeReadme } from './RecipeReadme';
import { RecipeTags } from './RecipeTags';
import styles from './recipePage.module.css';

/* A recipe as a full documentation page, laid out like a component page: its tags, a one-line summary, the live
   preview, the ODS components it is built from, the README as overview, and the source. */
const RecipePage = ({ recipeKey }: { recipeKey: string }) => {
  const recipe = (odsRecipeJson.component as Record<string, Recipe>)[recipeKey];

  if (!recipe) {
    return null;
  }

  const odsComponents = recipe.odsComponents ?? [];
  const readme = (recipe.source as unknown as Record<string, string>)['README.md'] ?? '';

  return (
    <DocArticle>
      <div className={ styles['recipe-page__tags'] }>
        <RecipeTags tags={ recipe.tags ?? [] } />
      </div>

      <RecipeReadme name={ recipe.name } odsComponents={ odsComponents } readme={ readme }>
        <div className={ styles['recipe-page__block'] }>
          <RecipePreview recipe={ recipe } />
        </div>
        <ComponentsUsed odsComponents={ odsComponents } />
      </RecipeReadme>

      <Heading label="Source code" level={ 2 } />
      <div className={ styles['recipe-page__block'] }>
        <RecipeSource recipe={ recipe } />
      </div>
    </DocArticle>
  );
};

export { RecipePage };
