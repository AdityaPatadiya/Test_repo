import React from 'react';

type PinnedItemsProps = {
  id: string;
  name: string;
  label: string;
};

const PinnedItems = React.forwardRef<HTMLDivElement, PinnedItemsProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="pinned-card" data-id={id} data-name={name} data-label={label}></div>
  );
});

PinnedItems.displayName = 'PinnedItems';

export default PinnedItems;

