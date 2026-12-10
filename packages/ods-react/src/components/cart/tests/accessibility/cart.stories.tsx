import { useState } from 'react';
import { ICON_NAME, Icon } from '../../../icon/src';
import { VisuallyHidden } from '../../../visually-hidden/src';
import { Cart, CartAction, CartEmpty, CartExtraContent, CartProductGroup, CartProductGroupItem, CartTotal } from '../../src';

export default {
  component: Cart,
  title: 'Tests accessibility',
};

export const AnnouncedTotal = () => {
  const [hasBackup, setHasBackup] = useState(true);

  return (
    <Cart>
      <CartProductGroup
        label="VPS Starter"
        open
        price="10 €">
        {
          hasBackup &&
          <CartProductGroupItem
            label="Backup option"
            onRemove={ () => setHasBackup(false) }
            price="2 €" />
        }
      </CartProductGroup>

      <CartTotal
        label="Total"
        price={ hasBackup ? '12 €' : '10 €' }
        priceDetails="ex. VAT / month" />
    </Cart>
  );
};

export const Empty = () => (
  <Cart>
    <CartEmpty>
      Your cart is empty
    </CartEmpty>

    <CartAction>
      Continue my order <Icon name={ ICON_NAME.arrowRight } />
    </CartAction>
  </Cart>
);

export const Full = () => (
  <>
    <Cart>
      <CartProductGroup
        details="Domain"
        label="ods.fr"
        onRemove={ () => {} }
        open
        price="32.38 €">
        <CartProductGroupItem
          details="Duration"
          label="2 years"
          onRemove={ () => {} }
          price="32.38 €" />

        <CartProductGroupItem
          details="DNSSEC"
          label="Secure DNS"
          onRemove={ () => {} }
          price="Included"
          quantity={ 1 } />
      </CartProductGroup>

      <CartProductGroup
        details="Domain"
        label="ods-doc.fr"
        onRemove={ () => {} }
        price="12.70 €">
        <CartProductGroupItem
          details="Duration"
          label="2 years"
          onRemove={ () => {} }
          price="12.70 €" />
      </CartProductGroup>

      <CartExtraContent>
        23% VAT / 2 years: 10.36 €
      </CartExtraContent>

      <CartTotal
        label="Total"
        price="45.08 €"
        priceDetails="ex. VAT / year"
        totalDetails="2 products" />

      <CartAction>
        Continue my order <Icon name={ ICON_NAME.arrowRight } />
      </CartAction>
    </Cart>

    <VisuallyHidden role="status">
      Secure DNS added to your cart.
    </VisuallyHidden>
  </>
);

export const RemoveButtons = () => (
  <Cart locale="fr">
    <CartProductGroup
      label="VPS Starter"
      onRemove={ () => {} }
      open
      price="10 €">
      <CartProductGroupItem
        label="Backup option"
        onRemove={ () => {} }
        price="2 €" />

      <CartProductGroupItem
        label={ <strong>Extra IP</strong> }
        onRemove={ () => {} }
        price="3 €" />
    </CartProductGroup>
  </Cart>
);
