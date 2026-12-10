import { FormField, FormFieldLabel } from '../../../form-field/src';
import { Clipboard, ClipboardControl, ClipboardTrigger } from '../../src';

export default {
  component: Clipboard,
  title: 'Tests accessibility',
};

export const CopyStatus = () => (
  <FormField>
    <FormFieldLabel>SSH key</FormFieldLabel>

    <Clipboard value="ssh-rsa AAAA">
      <ClipboardControl />
      <ClipboardTrigger
        data-testid="trigger"
        labelCopy="Copy the key"
        labelCopySuccess="Key copied" />
    </Clipboard>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>API key</FormFieldLabel>

    <Clipboard
      disabled
      value="loremipsum">
      <ClipboardControl />
      <ClipboardTrigger />
    </Clipboard>
  </FormField>
);

export const Loading = () => (
  <FormField>
    <FormFieldLabel>API key</FormFieldLabel>

    <Clipboard value="loremipsum">
      <ClipboardControl loading />
      <ClipboardTrigger />
    </Clipboard>
  </FormField>
);

export const Masked = () => (
  <FormField>
    <FormFieldLabel>API key</FormFieldLabel>

    <Clipboard value="loremipsum">
      <ClipboardControl maskOption={{ enable: true }} />
      <ClipboardTrigger />
    </Clipboard>
  </FormField>
);
