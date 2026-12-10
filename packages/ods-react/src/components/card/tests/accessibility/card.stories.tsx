import { Card } from '../../src';

export default {
  component: Card,
  title: 'Tests accessibility',
};

export const AlternativeGrouping = () => (
  <div role="list">
    <Card role="listitem">
      Starter plan
    </Card>

    <Card role="listitem">
      Pro plan
    </Card>
  </div>
);

export const Default = () => (
  <Card>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </Card>
);

export const Grouping = () => (
  <ul>
    <li>
      <Card>
        Starter plan
      </Card>
    </li>

    <li>
      <Card>
        Pro plan
      </Card>
    </li>
  </ul>
);
