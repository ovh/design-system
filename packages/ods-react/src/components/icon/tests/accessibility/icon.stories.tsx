import { ICON_NAME, Icon } from '../../src';

export default {
  component: Icon,
  title: 'Tests accessibility',
};

export const Decorative = () => (
  <Icon name={ ICON_NAME.home } />
);

export const Informative = () => (
  <Icon
    aria-label="Help"
    name={ ICON_NAME.circleQuestion }
    role="img" />
);

export const Rating = () => (
  <>
    <label
      htmlFor="rating"
      id="rating-label">
      Rating
    </label>

    <div
      aria-labelledby="rating-label"
      id="rating"
      role="radiogroup">
      <Icon aria-checked="false" aria-label="one star" name={ ICON_NAME.star } role="radio" tabIndex={ -1 } />
      <Icon aria-checked="true" aria-label="two star" name={ ICON_NAME.star } role="radio" tabIndex={ 0 } />
      <Icon aria-checked="false" aria-label="three star" name={ ICON_NAME.star } role="radio" tabIndex={ -1 } />
      <Icon aria-checked="false" aria-label="four star" name={ ICON_NAME.star } role="radio" tabIndex={ -1 } />
      <Icon aria-checked="false" aria-label="five star" name={ ICON_NAME.star } role="radio" tabIndex={ -1 } />
    </div>
  </>
);
