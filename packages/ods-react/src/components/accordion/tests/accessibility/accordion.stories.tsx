import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../src';

export default {
  component: Accordion,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Accordion defaultValue={ ['shipping'] }>
    <AccordionItem value="shipping">
      <AccordionTrigger>
        Shipping
      </AccordionTrigger>
      <AccordionContent>
        Orders are shipped within two business days.
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="returns">
      <AccordionTrigger>
        Returns
      </AccordionTrigger>
      <AccordionContent>
        Items can be returned within thirty days.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export const Disabled = () => (
  <Accordion disabled>
    <AccordionItem value="shipping">
      <AccordionTrigger>
        Shipping
      </AccordionTrigger>
      <AccordionContent>
        Orders are shipped within two business days.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export const ItemDisabled = () => (
  <Accordion>
    <AccordionItem disabled value="shipping">
      <AccordionTrigger>
        Shipping
      </AccordionTrigger>
      <AccordionContent>
        Orders are shipped within two business days.
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="returns">
      <AccordionTrigger>
        Returns
      </AccordionTrigger>
      <AccordionContent>
        Items can be returned within thirty days.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);
