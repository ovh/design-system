import odsWebsiteJson from '@ovhcloud/ods-website/json';
import { WEBSITE_ENTRIES, type WebsiteKind, type WebsiteMetadata } from '@ovhcloud/ods-website';
import { useState } from 'react';
import { TABS_SIZE, Tab, TabContent, TabList, Tabs } from '../../../../../ods-react/src/components/tabs/src';
import { DocArticle } from '../../DocArticle';
import { Heading } from '../../Heading';
import { SourceTabs } from '../recipes/RecipeCard';
import { ComponentsUsed, RecipeReadme } from '../recipes/RecipeReadme';
import { WebsitePreview } from './WebsitePreview';
import styles from './website.module.css';

/* One entry of the website JSON: its metadata, its README, and its source files (entry root and per variant). */
type WebsiteJson = WebsiteMetadata & {
  odsComponents: string[],
  readme: string,
  source: Record<string, string>,
  variantSource: Record<string, Record<string, string>>,
};

const DEFAULT_VARIANT = 'default';

const capitalise = (name: string): string => name.charAt(0).toUpperCase() + name.slice(1);

/* A component or a recipe of @ovhcloud/ods-website as a documentation page: a one-line summary, a variant
   switcher (when there are two variants or more), the live preview of the selected variant, its
   description, the README, the components used, and the source of the entry and of the variant. */
const WebsitePage = ({ entryKey, kind }: { entryKey: string, kind: WebsiteKind }) => {
  const json = ((kind === 'component' ? odsWebsiteJson.component : odsWebsiteJson.recipe) as Record<string, WebsiteJson> | undefined)?.[entryKey];
  const entry = json ? WEBSITE_ENTRIES[json.reactTag] : undefined;
  const variants = json?.variants ?? [];
  const [selected, setSelected] = useState<string>(variants[0]?.name ?? DEFAULT_VARIANT);

  if (!json || !entry) {
    return null;
  }

  const description = variants.find((variant) => variant.name === selected)?.description;
  const files = { ...json.source, ...json.variantSource?.[selected] };

  const example = (
    <>
      <div className={ styles['website-page__block'] }>
        <div className={ styles['website-page__canvas'] }>
          <WebsitePreview entry={ entry } variant={ selected } />
        </div>
      </div>

      { description && <p>{ description }</p> }
    </>
  );

  return (
    <DocArticle>
      <RecipeReadme name={ json.name } odsComponents={ json.odsComponents } readme={ json.readme }>
        { variants.length > 1 ? (
          // The selected tab controls its panel, and only the selected panel holds the example. The ODS Tabs set
          // aria-controls on the selected trigger only.
          <Tabs className={ styles['website-page__variants'] } onValueChange={ (event) => setSelected(event.value) } size={ TABS_SIZE.xs } value={ selected }>
            <TabList>
              { variants.map((variant) => <Tab key={ variant.name } value={ variant.name }>{ capitalise(variant.name) }</Tab>) }
            </TabList>
            { variants.map((variant) => (
              <TabContent key={ variant.name } value={ variant.name }>
                { variant.name === selected && example }
              </TabContent>
            )) }
          </Tabs>
        ) : example }
      </RecipeReadme>

      <ComponentsUsed odsComponents={ json.odsComponents } />

      <Heading label="Source code" level={ 2 } />
      <div className={ styles['website-page__block'] }>
        <SourceTabs files={ files } key={ selected } />
      </div>
    </DocArticle>
  );
};

export { WebsitePage, type WebsiteJson };
