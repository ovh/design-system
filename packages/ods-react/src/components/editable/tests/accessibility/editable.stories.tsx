import { BUTTON_EMPHASIS, BUTTON_SIZE, Button } from '../../../button/src';
import { Input } from '../../../input/src';
import { Editable, EditableActions, EditableCancelTrigger, EditableDisplay, EditableDisplayEmpty, EditableEditTrigger, EditableInput, EditableSubmitTrigger } from '../../src';

export default {
  component: Editable,
  title: 'Tests accessibility',
};

export const CustomActions = () => (
  <Editable defaultEditing>
    <EditableDisplay>
      My dashboard
    </EditableDisplay>

    <EditableInput>
      <Input
        aria-label="Dashboard name"
        defaultValue="My dashboard" />
    </EditableInput>

    <EditableActions>
      {
        ({ editing }) => (
          editing
            ? <>
              <EditableSubmitTrigger asChild>
                <Button emphasis={ BUTTON_EMPHASIS.high } size={ BUTTON_SIZE.sm }>Submit</Button>
              </EditableSubmitTrigger>

              <EditableCancelTrigger asChild>
                <Button emphasis={ BUTTON_EMPHASIS.medium } size={ BUTTON_SIZE.sm }>Cancel</Button>
              </EditableCancelTrigger>
            </>
            : <EditableEditTrigger asChild>
              <Button emphasis={ BUTTON_EMPHASIS.high } size={ BUTTON_SIZE.sm }>Edit</Button>
            </EditableEditTrigger>
        )
      }
    </EditableActions>
  </Editable>
);

export const Default = () => (
  <Editable>
    <EditableDisplay>
      My dashboard
    </EditableDisplay>

    <EditableInput>
      <Input
        aria-label="Dashboard name"
        defaultValue="My dashboard" />
    </EditableInput>

    <EditableActions />
  </Editable>
);

export const Editing = () => (
  <Editable defaultEditing>
    <EditableDisplay>
      My dashboard
    </EditableDisplay>

    <EditableInput>
      <Input
        aria-label="Dashboard name"
        defaultValue="My dashboard" />
    </EditableInput>

    <EditableActions />
  </Editable>
);

export const Empty = () => (
  <Editable>
    <EditableDisplay>
      <EditableDisplayEmpty>Empty value</EditableDisplayEmpty>
    </EditableDisplay>

    <EditableInput>
      <Input aria-label="Dashboard name" />
    </EditableInput>

    <EditableActions />
  </Editable>
);
