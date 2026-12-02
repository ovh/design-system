enum SEARCH_TAG {
  ai = 'ai',
  cart = 'cart',
  dialog = 'dialog',
  form = 'form',
  interactive = 'interactive',
  media = 'media',
  presentation = 'presentation',
  product = 'product',
  status = 'status',
  website = 'website',
}

type SearchTag = `${SEARCH_TAG}`;

const SEARCH_TAGS = Object.freeze(Object.values(SEARCH_TAG));

export {
  SEARCH_TAG,
  SEARCH_TAGS,
  type SearchTag,
};
