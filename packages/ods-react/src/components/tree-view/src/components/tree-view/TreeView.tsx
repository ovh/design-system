import { TreeView as VendorTreeView } from '@ark-ui/react/tree-view';
import classNames from 'classnames';
import { type ComponentPropsWithRef, type FC, type JSX, forwardRef, useMemo } from 'react';
import { useFormField, useFormFieldId } from '../../../../form-field/src';
import { type TreeViewExpandedChangeDetail, type TreeViewItem, TreeViewProvider, type TreeViewRootProp } from '../../contexts/useTreeView';
import { createCollectionFromItems, normalizeSelectedOnChange } from '../../controller/tree-view';
import style from './treeView.module.scss';

interface TreeViewProp extends Omit<ComponentPropsWithRef<'div'>, 'defaultCheckedValue' | 'defaultValue'>, TreeViewRootProp {}

const TreeView: FC<TreeViewProp> = forwardRef(({
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  defaultExpandedValue,
  defaultValue,
  disabled,
  expandedValue,
  items,
  multiple,
  onExpandedChange,
  onValueChange,
  value,
  ...props
}, ref): JSX.Element => {
  const fieldContext = useFormField();
  const collection = useMemo(() => createCollectionFromItems(items), [items]);

  useFormFieldId(null);

  const idToIndexPath = useMemo(() => {
    const map = new Map<string, number[]>();
    function visit(nodes: Array<TreeViewItem> | undefined, base: number[] = []): void {
      if (!nodes?.length) {
        return;
      }
      nodes.forEach((node, i) => {
        const path = [...base, i];
        map.set(node.id, path);
        if (node.children?.length) {
          visit(node.children, path);
        }
      });
    }
    visit(items, []);
    return map;
  }, [items]);

  function handleSelectionChange(details: { selectedValue: string | string[] }): void {
    if (!onValueChange) {
      return;
    }
    const selectedValue = normalizeSelectedOnChange(details.selectedValue, multiple);
    const normalizedValue = Array.isArray(selectedValue) ? selectedValue : [selectedValue];
    onValueChange({ value: normalizedValue });
  }

  function handleCheckedChange(details: { checkedValue: string[] }): void {
    if (!onValueChange) {
      return;
    }
    onValueChange({ value: details.checkedValue });
  }

  function handleExpandedChange(details: TreeViewExpandedChangeDetail): void {
    if (!onExpandedChange) {
      return;
    }
    onExpandedChange(details);
  }

  return (
    <TreeViewProvider
      disabled={ disabled }
      getIndexPathForId={ (id: string) => idToIndexPath.get(id) as number[] | undefined }
      multiple={ multiple }>
      <VendorTreeView.Root
        className={ classNames(style['tree-view'], className) }
        collection={ collection }
        data-ods="tree-view"
        defaultExpandedValue={ defaultExpandedValue }
        expandedValue={ expandedValue }
        onExpandedChange={ handleExpandedChange }
        ref={ ref }
        selectionMode={ multiple ? 'multiple' : 'single' }
        { ...(multiple
          ? {
            checkedValue: value,
            defaultCheckedValue: defaultValue,
            onCheckedChange: handleCheckedChange,
          }
          : {
            defaultSelectedValue: defaultValue,
            onSelectionChange: handleSelectionChange,
            selectedValue: value,
          }) }
        { ...props }>
        {/* The element with role="tree" carries the name, not the root: Ark otherwise names it "Tree View".
            An empty aria-labelledby clears Ark's default, which points to a label we never render. */}
        <VendorTreeView.Tree
          aria-describedby={ ariaDescribedBy || fieldContext?.ariaDescribedBy || undefined }
          aria-invalid={ ariaInvalid || fieldContext?.invalid || undefined }
          aria-label={ ariaLabel }
          aria-labelledby={ ariaLabelledBy || (ariaLabel ? '' : (fieldContext?.labelId ?? '')) }>
          { children }
        </VendorTreeView.Tree>
      </VendorTreeView.Root>
    </TreeViewProvider>
  );
});

TreeView.displayName = 'TreeView';

export {
  TreeView,
  type TreeViewProp,
};
