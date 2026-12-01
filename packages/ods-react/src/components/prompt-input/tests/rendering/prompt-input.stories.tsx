import { type JSX } from 'react';
import { PromptInput, PromptInputControls, PromptInputFileUploadButton, PromptInputSendButton, PromptInputTextControl } from '../../src';

export default {
  component: PromptInput,
  title: 'Tests rendering',
};

export const sendButtonDisabledNoTextNoFile = (): JSX.Element => (
  <PromptInput>
    <PromptInputControls>
      <PromptInputFileUploadButton />
      <PromptInputTextControl />
      <PromptInputSendButton />
    </PromptInputControls>
  </PromptInput>
);

export const sendButtonEnabledWithText = (): JSX.Element => (
  <PromptInput value="input text value">
    <PromptInputControls>
      <PromptInputFileUploadButton />
      <PromptInputTextControl />
      <PromptInputSendButton />
    </PromptInputControls>
  </PromptInput>
);

export const sendButtonEnabledWithFile = (): JSX.Element => (
  <PromptInput fileCollection={[new File(['foo'], 'text-file.txt', { type: 'text/plain' })]}>
    <PromptInputControls>
      <PromptInputFileUploadButton />
      <PromptInputTextControl />
      <PromptInputSendButton />
    </PromptInputControls>
  </PromptInput>
);

export const sendButtonEnabledWithTextAndFile = (): JSX.Element => (
  <PromptInput value="input text value" fileCollection={[new File(['foo'], 'text-file.txt', { type: 'text/plain' })]}>
    <PromptInputControls>
      <PromptInputFileUploadButton />
      <PromptInputTextControl />
      <PromptInputSendButton />
    </PromptInputControls>
  </PromptInput>
);
