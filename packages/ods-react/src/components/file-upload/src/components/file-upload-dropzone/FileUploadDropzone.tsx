import { FileUpload, useFileUploadContext } from '@ark-ui/react/file-upload';
import classNames from 'classnames';
import { type FC, type JSX, useId, useMemo } from 'react';
import { BUTTON_EMPHASIS, BUTTON_SIZE, Button } from '../../../../button/src';
import { ICON_NAME, Icon } from '../../../../icon/src';
import { FILE_UPLOAD_VARIANT, type FileUploadVariant } from '../../constants/file-upload-variant';
import style from './fileUploadDropzone.module.scss';

interface FileUploadDropzoneProp {
  acceptedFileLabel?: string,
  describedBy?: string,
  dropzoneLabel: string,
  error?: string,
  invalid?: boolean,
  labelledBy?: string,
  maxFile?: number,
  maxFileLabel?: string,
  maxSize?: number,
  maxSizeLabel?: string,
  triggerLabel: string,
  variant: FileUploadVariant,
}

const FileUploadDropzone: FC<FileUploadDropzoneProp> = ({
  acceptedFileLabel,
  describedBy,
  dropzoneLabel,
  error,
  invalid,
  labelledBy,
  maxFile,
  maxFileLabel,
  maxSize,
  maxSizeLabel,
  triggerLabel,
  variant,
}): JSX.Element => {
  const ruleBlockId = useId();
  const triggerLabelId = useId();
  const { disabled, dragging, getFileSize } = useFileUploadContext();
  const hasRule = useMemo(() => !!acceptedFileLabel || !!maxFileLabel || !!maxSizeLabel, [acceptedFileLabel, maxFileLabel, maxSizeLabel]);
  const isCompact = variant === FILE_UPLOAD_VARIANT.compact;

  return (
    <div className={ style['file-upload-dropzone'] }>
      {
        hasRule &&
        <div
          className={ style['file-upload-dropzone__rules'] }
          id={ ruleBlockId }>
          {
            maxFileLabel && typeof maxFile === 'number' && maxFile >= 0 &&
            <span>
              { maxFileLabel }&nbsp;{ maxFile }
            </span>
          }

          {
            maxSizeLabel && typeof maxSize === 'number' && maxSize >= 0 &&
            <span>
              { maxSizeLabel }&nbsp;{ getFileSize({ size: maxSize } as File) }
            </span>
          }

          {
            acceptedFileLabel &&
            <span>
              { acceptedFileLabel }
            </span>
          }
        </div>
      }

      <div className={ classNames(
        style['file-upload-dropzone__zone'],
        { [style['file-upload-dropzone__zone--compact']]: isCompact },
        { [style['file-upload-dropzone__zone--dragging']]: dragging },
        { [style['file-upload-dropzone__zone--disabled']]: disabled },
        { [style['file-upload-dropzone__zone--invalid']]: invalid },
      )}>
        {
          !isCompact &&
          <Icon
            className={ style['file-upload-dropzone__zone__icon'] }
            name={ ICON_NAME.filePlus } />
        }

        <span>
          { dropzoneLabel }
        </span>

        { /* The file input is hidden from assistive technologies: the trigger is the control they
             reach, so it carries the name, the description and the state of the field. */ }
        <FileUpload.Trigger asChild>
          <Button
            aria-describedby={ [hasRule ? ruleBlockId : '', describedBy].filter(Boolean).join(' ') || undefined }
            aria-invalid={ invalid || undefined }
            aria-labelledby={ labelledBy ? `${labelledBy} ${triggerLabelId}` : undefined }
            emphasis={ BUTTON_EMPHASIS.low }
            size={ BUTTON_SIZE.md }>
            <Icon name={ ICON_NAME.upload } /> <span id={ triggerLabelId }>{ triggerLabel }</span>
          </Button>
        </FileUpload.Trigger>
      </div>

      {
        !!error &&
        <div
          className={ style['file-upload-dropzone__error'] }
          role="alert">
          { error }
        </div>
      }
    </div>
  );
};

FileUploadDropzone.displayName = 'FileUploadDropzone';

export {
  FileUploadDropzone,
  type FileUploadDropzoneProp,
};
