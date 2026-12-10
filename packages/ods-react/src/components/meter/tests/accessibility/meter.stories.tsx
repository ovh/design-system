import { TEXT_PRESET, Text } from '../../../text/src';
import { Meter } from '../../src';

export default {
  component: Meter,
  title: 'Tests accessibility',
};

export const AriaLabel = () => (
  <Meter
    aria-label="Gauge"
    low={ 40 }
    value={ 35 } />
);

export const AriaLabelledby = () => (
  <>
    <Text
      id="meter-label"
      preset={ TEXT_PRESET.label }>
      Gauge:
    </Text>

    <Meter
      aria-labelledby="meter-label"
      low={ 40 }
      value={ 35 } />
  </>
);

export const AriaValuetext = () => (
  <Meter
    aria-label="Gauge"
    aria-valuetext="35 files uploaded"
    low={ 40 }
    value={ 35 } />
);
