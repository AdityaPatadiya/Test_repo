import React from 'react';

type EmojiPickerProps = {
  id: string;
  name: string;
  label: string;
};

const EmojiPicker = React.forwardRef<HTMLDivElement, EmojiPickerProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="control-circle" data-id={id} data-name={name} data-label={label} style={{ width: '40px', height: '40px' }} />
  );
});

EmojiPicker.displayName = 'EmojiPicker';

export default EmojiPicker;

