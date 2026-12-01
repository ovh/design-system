import { type ReactElement } from 'react';
import { type HeroProp } from './Hero.types';
import { Card } from './variants/card/Card';
import { Search } from './variants/search/Search';
import { Split } from './variants/split/Split';

const Hero = (props: HeroProp): ReactElement => {
  if (props.variant === 'card') {
    return <Card {...props} />;
  }

  if (props.variant === 'search') {
    return <Search {...props} />;
  }

  return <Split {...props} />;
};

export { Hero, type HeroProp };
