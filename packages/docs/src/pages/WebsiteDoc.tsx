import { type NavPage } from '../nav/model';

/* Website page: one component or recipe of @ovhcloud/ods-website, or one of its galleries. The body
   is a placeholder until the galleries and entry pages are built on the package. */

const WebsiteDoc = ({ page }: { page: NavPage }) => (
  <article className="doc">
    <h1>{ page.title }</h1>
  </article>
);

export { WebsiteDoc };
