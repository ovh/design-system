/* The label and the gallery link of a recipe tag. Pure module: the tag links, the gallery filter
   and the recipes suite (tests/recipes.mjs) must share these labels. */
const GALLERY_PATH = '/recipes/components';
const TAGS_PARAM = 'tags';
/* Tags whose label is not the tag with a capital letter. */
const TAG_LABELS: Record<string, string> = { ai: 'AI' };

const tagLabel = (tag: string): string => TAG_LABELS[tag] ?? `${tag.charAt(0).toUpperCase()}${tag.slice(1)}`;

/* The gallery showing the recipes that carry this tag. */
const galleryTagPath = (tag: string): string => `${GALLERY_PATH}?${new URLSearchParams({ [TAGS_PARAM]: tag })}`;

export { TAGS_PARAM, galleryTagPath, tagLabel };
