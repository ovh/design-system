import { Avatar } from '../../src';

export default {
  component: Avatar,
  title: 'Tests accessibility',
};

const IMAGE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGNgCLgOAAF7ASjrh04sAAAAAElFTkSuQmCC';

export const Default = () => (
  <Avatar />
);

export const Initials = () => (
  <Avatar>
    JD
  </Avatar>
);

export const Meaningful = () => (
  <Avatar
    aria-label="Jane Doe"
    role="img"
    src={ IMAGE } />
);

export const WithImage = () => (
  <Avatar src={ IMAGE } />
);
