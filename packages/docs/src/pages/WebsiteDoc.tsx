import { MarkdownLink } from '../doc/MarkdownLink';
import { WebsiteGallery } from '../doc/ports/website/WebsiteGallery';
import { WebsitePage } from '../doc/ports/website/WebsitePage';
import { type NavPage } from '../nav/model';

/* Website section: /website/components and /website/recipes are the galleries of @ovhcloud/ods-website,
   /website/<group>/<key> one of its entries, as a full documentation page. A gallery has no ToC, so its
   Markdown link leads the article, as on the Recipe Gallery. */
const WebsiteDoc = ({ page }: { page: NavPage }) => {
  const [, group, key] = page.id.split('/');
  const kind = group === 'components' ? 'component' : 'recipe';

  if (!key) {
    return (
      <article className="doc doc--wide">
        <MarkdownLink className="doc-layout__toc-markdown" />
        <WebsiteGallery kind={ kind } />
      </article>
    );
  }
  return <WebsitePage entryKey={ key } kind={ kind } />;
};

export { WebsiteDoc };
