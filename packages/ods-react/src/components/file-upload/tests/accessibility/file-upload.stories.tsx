import { FormField, FormFieldLabel } from '../../../form-field/src';
import { FILE_UPLOAD_I18N, FileUpload, FileUploadItem, FileUploadList } from '../../src';

export default {
  component: FileUpload,
  title: 'Tests accessibility',
};

const file = new File(['foo'], 'invoice.pdf', { type: 'application/pdf' });

const i18n = {
  [FILE_UPLOAD_I18N.cancelButton]: `Cancel uploading ${file.name}`,
  [FILE_UPLOAD_I18N.deleteButton]: `Remove ${file.name}`,
  [FILE_UPLOAD_I18N.progressBar]: `Uploading ${file.name}`,
};

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Files:
    </FormFieldLabel>

    <FileUpload>
      <FileUploadList>
        <FileUploadItem
          file={ file }
          i18n={ i18n } />
      </FileUploadList>
    </FileUpload>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>
      Files:
    </FormFieldLabel>

    <FileUpload disabled>
      <FileUploadList>
        <FileUploadItem
          file={ file }
          i18n={ i18n } />
      </FileUploadList>
    </FileUpload>
  </FormField>
);

export const Error = () => (
  <FormField>
    <FormFieldLabel>
      Files:
    </FormFieldLabel>

    <FileUpload
      accept="application/pdf"
      acceptedFileLabel="PDF files only"
      error="File(s) not of the expected format"
      maxFile={ 3 }
      maxFileLabel="Maximum file allowed:">
      <FileUploadList>
        <FileUploadItem
          error="The upload failed"
          file={ file }
          i18n={ i18n } />
      </FileUploadList>
    </FileUpload>
  </FormField>
);

export const Uploading = () => (
  <FormField>
    <FormFieldLabel>
      Files:
    </FormFieldLabel>

    <FileUpload>
      <FileUploadList>
        <FileUploadItem
          file={ file }
          i18n={ i18n }
          progress={ 45 } />
      </FileUploadList>
    </FileUpload>
  </FormField>
);
