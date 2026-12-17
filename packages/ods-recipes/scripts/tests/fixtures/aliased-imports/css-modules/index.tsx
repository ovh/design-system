import { Button as OdsButton, type ButtonProp, Text } from '@ovhcloud/ods-react';

export const Root = (prop: ButtonProp) => <OdsButton { ...prop }><Text>Root</Text></OdsButton>;
