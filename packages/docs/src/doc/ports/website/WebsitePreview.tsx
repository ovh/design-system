import { type WebsiteEntry } from '@ovhcloud/ods-website';
import { type FormEvent, type MouseEvent } from 'react';
import styles from './website.module.css';

/* The entries render real links and a real search form: inside the docs, a click on a link or a submit
   must not navigate away from the page. Handled here, not in the package. */
const keepInDocsOnClick = (event: MouseEvent<HTMLDivElement>) => {
  if (event.target instanceof Element && event.target.closest('a[href]')) {
    event.preventDefault();
  }
};

const keepInDocsOnSubmit = (event: FormEvent<HTMLDivElement>) => {
  event.preventDefault();
};

/* One example of an entry, rendered under the docs' current theme. */
const WebsitePreview = ({ entry, variant }: { entry: WebsiteEntry, variant: string }) => {
  const { Component } = entry;

  return (
    <div className={ styles['website-preview'] } onClickCapture={ keepInDocsOnClick } onSubmitCapture={ keepInDocsOnSubmit }>
      <Component { ...entry.examples[variant] } />
    </div>
  );
};

export { WebsitePreview };
