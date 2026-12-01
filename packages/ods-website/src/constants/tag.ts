enum WEBSITE_TAG {
  content = 'content',
  form = 'form',
  header = 'header',
  media = 'media',
  navigation = 'navigation',
  product = 'product',
}

type WebsiteTag = `${WEBSITE_TAG}`;

const WEBSITE_TAGS = Object.freeze(Object.values(WEBSITE_TAG));

export { WEBSITE_TAG, WEBSITE_TAGS, type WebsiteTag };
