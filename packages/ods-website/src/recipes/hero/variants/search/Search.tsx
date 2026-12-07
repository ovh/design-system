import { Button, FormField, FormFieldLabel, Input, VisuallyHidden } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type FormEvent, type ReactElement } from 'react';
import { MediaImage } from '../../../../shared';
import { type HeroSearchProp } from '../../Hero.types';
import { HeroDescription, HeroTitle } from '../../HeroBody';
import styles from './Search.module.scss';

/**
 * A brand card with the title, the description and the media, and a search form across its bottom edge.
 * The form is a real GET form on `action`: with no JavaScript it navigates there. With onSearch, the submit is
 * intercepted and the trimmed query is passed to it instead.
 */
const Search = ({
  action,
  className,
  description,
  headingLevel,
  inputName = 'q',
  media,
  onSearch,
  searchLabel,
  searchPlaceholder,
  submitLabel,
  title,
}: HeroSearchProp): ReactElement => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    if (!onSearch) {
      return;
    }

    event.preventDefault();
    onSearch(String(new FormData(event.currentTarget).get(inputName) ?? '').trim());
  };

  return (
    <section className={classNames(styles['hero-search'], className)}>
      <div className={styles['hero-search__card']}>
        <div className={styles['hero-search__body']}>
          <div className={styles['hero-search__content']}>
            <HeroTitle headingLevel={headingLevel} title={title} />
            {description && <HeroDescription description={description} />}
          </div>

          {media && (
            <div className={styles['hero-search__visual']}>
              <MediaImage loading="eager" {...media} />
            </div>
          )}
        </div>

        <form
          action={action}
          aria-label={searchLabel}
          className={styles['hero-search__form']}
          method="get"
          role="search"
          onSubmit={handleSubmit}
        >
          <FormField className={styles['hero-search__field']}>
            <VisuallyHidden>
              <FormFieldLabel>{searchLabel}</FormFieldLabel>
            </VisuallyHidden>
            <Input
              className={styles['hero-search__input']}
              name={inputName}
              placeholder={searchPlaceholder ?? searchLabel}
            />
          </FormField>
          <Button className={styles['hero-search__submit']} type="submit">
            {submitLabel}
          </Button>
        </form>
      </div>
    </section>
  );
};

export { Search };
