import { MESSAGE_BUBBLE_VARIANT, MessageBubble } from '../../src';

export default {
  component: MessageBubble,
  title: 'Tests accessibility',
};

export const Ai = () => (
  <MessageBubble variant={ MESSAGE_BUBBLE_VARIANT.ai }>
    This is an AI message
  </MessageBubble>
);

export const Default = () => (
  <MessageBubble>
    Hello, how can I help you?
  </MessageBubble>
);

export const Error = () => (
  <MessageBubble error>
    An error occurred while generating the response.
  </MessageBubble>
);

export const Typing = () => (
  <MessageBubble typing />
);
