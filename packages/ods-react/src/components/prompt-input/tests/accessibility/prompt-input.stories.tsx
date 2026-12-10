import { FileThumbnail } from '../../../file-thumbnail/src';
import { PromptInput, PromptInputControls, PromptInputFileUploadButton, PromptInputFiles, PromptInputSendButton, PromptInputTextControl } from '../../src';

export default {
  component: PromptInput,
  title: 'Tests accessibility',
};

export const Default = () => (
  <PromptInput>
    <PromptInputControls>
      <PromptInputFileUploadButton />
      <PromptInputTextControl aria-label="Ask someone about something…" />
      <PromptInputSendButton />
    </PromptInputControls>
  </PromptInput>
);

export const Disabled = () => (
  <PromptInput defaultValue="Nobody's here to answer…" disabled>
    <PromptInputControls>
      <PromptInputFileUploadButton aria-label="Attach a file" />
      <PromptInputTextControl aria-label="Ask someone about something…" />
      <PromptInputSendButton aria-label="Send message" />
    </PromptInputControls>
  </PromptInput>
);

export const Loading = () => (
  <PromptInput loading>
    <PromptInputControls>
      <PromptInputFileUploadButton aria-label="Attach file" />
      <PromptInputTextControl aria-label="Ask someone about something…" />
      <PromptInputSendButton aria-label="Request is processing" />
    </PromptInputControls>
  </PromptInput>
);

export const ReadOnly = () => (
  <PromptInput defaultValue="This is a read-only prompt input." readOnly>
    <PromptInputControls>
      <PromptInputFileUploadButton aria-label="Attach a file" />
      <PromptInputTextControl aria-label="Ask someone about something…" />
      <PromptInputSendButton aria-label="Send message" />
    </PromptInputControls>
  </PromptInput>
);

const pdfFile = new File(['foo'], 'loading-pdf-file.pdf', { type: 'application/pdf' });
const textFile = new File(['bar'], 'text-file.txt', { type: 'text/plain' });

export const WithFiles = () => (
  <PromptInput fileCollection={ [pdfFile, textFile] }>
    <PromptInputFiles>
      <FileThumbnail file={ pdfFile } progress={ 45 } />
      <FileThumbnail file={ textFile } />
    </PromptInputFiles>

    <PromptInputControls>
      <PromptInputFileUploadButton aria-label="Attach a file" />
      <PromptInputTextControl aria-label="Ask someone about something…" />
      <PromptInputSendButton aria-label="Send message" />
    </PromptInputControls>
  </PromptInput>
);
