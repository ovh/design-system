import { useEffect } from 'react';
import { ICON_NAME } from '../../../icon/src';
import { Toaster, toast } from '../../src';

export default {
  component: Toaster,
  title: 'Tests accessibility',
};

export const Critical = () => {
  useEffect(() => {
    toast.critical('Your payment failed', { id: 'critical' });
  }, []);

  return <Toaster duration={ Infinity } />;
};

export const Default = () => {
  useEffect(() => {
    toast('Notification message', { id: 'default' });
  }, []);

  return <Toaster duration={ Infinity } />;
};

export const NonDismissible = () => {
  useEffect(() => {
    toast('Non dismissible toast', { id: 'non-dismissible' });
  }, []);

  return <Toaster dismissible={ false } duration={ Infinity } />;
};

export const WithIcon = () => {
  useEffect(() => {
    toast('Notification message with icon', { icon: ICON_NAME.circleInfo, id: 'with-icon' });
  }, []);

  return <Toaster duration={ Infinity } />;
};
