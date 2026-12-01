import odsWebsiteJson from '@ovhcloud/ods-website/json';
import { WEBSITE_ENTRIES, type WebsiteKind } from '@ovhcloud/ods-website';
import Markdown from 'markdown-to-jsx';
import { Link as RouterLink } from 'react-router-dom';
import { Badge } from '../../../../../ods-react/src/components/badge/src';
import { CARD_STATUS, Card } from '../../../../../ods-react/src/components/card/src';
import { TEXT_PRESET, Text } from '../../../../../ods-react/src/components/text/src';
import { Link } from '../../../ods';
import { summaryOf } from '../recipes/RecipeReadme';
import { type WebsiteJson } from './WebsitePage';
import { WebsitePreview } from './WebsitePreview';
import styles from './website.module.css';

const GROUP_OF_KIND: Record<WebsiteKind, { group: string, list: 'components' | 'recipes', map: 'component' | 'recipe' }> = {
  component: { group: 'components', list: 'components', map: 'component' },
  recipe: { group: 'recipes', list: 'recipes', map: 'recipe' },
};

/* A card: the entry's name links to its page, with its first sentence, its tags, and its default example
   in a clipped frame. The frame is inert, so the example takes no focus and no click. */
const WebsiteCard = ({ entryKey, json, kind }: { entryKey: string, json: WebsiteJson, kind: WebsiteKind }) => {
  const entry = WEBSITE_ENTRIES[json.reactTag];
  const { summary } = summaryOf(json.readme);

  return (
    <div className={ styles['website-gallery__item'] }>
      <Card className={ styles['website-gallery__card'] } status={ CARD_STATUS.neutral }>
        <Text as="h2" className={ styles['website-gallery__card-title'] } preset={ TEXT_PRESET.heading5 }>
          <Link as={ RouterLink } to={ `/website/${GROUP_OF_KIND[kind].group}/${entryKey}` }>{ json.name }</Link>
        </Text>

        { summary && <p><Markdown options={{ forceInline: true }}>{ summary }</Markdown></p> }

        { json.tags.length > 0 && (
          <ul className={ styles['website-gallery__tags'] }>
            { json.tags.map((tag) => <li key={ tag }><Badge>{ tag }</Badge></li>) }
          </ul>
        ) }

        <div className={ styles['website-gallery__preview'] } inert>
          <WebsitePreview entry={ entry } variant={ json.variants[0]?.name ?? 'default' } />
        </div>
      </Card>
    </div>
  );
};

/* The gallery of one kind of website entry: one card per entry of the package. */
const WebsiteGallery = ({ kind }: { kind: WebsiteKind }) => {
  const { list, map } = GROUP_OF_KIND[kind];
  const entries = (odsWebsiteJson[map] ?? {}) as Record<string, WebsiteJson>;
  const keys = ((odsWebsiteJson.list?.[list] ?? []) as string[]).filter((key) => entries[key] && WEBSITE_ENTRIES[entries[key].reactTag]);

  return (
    <div className={ styles['website-gallery'] }>
      { keys.map((key) => <WebsiteCard entryKey={ key } json={ entries[key] } key={ key } kind={ kind } />) }
    </div>
  );
};

export { WebsiteGallery };
