import React from 'react';

type EmojiPicker2Props = {
  id: string;
  name: string;
  label: string;
};

const EmojiPicker2 = React.forwardRef<HTMLDivElement, EmojiPicker2Props>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="anno composer-left" data-id={id} data-name={name} data-label={label}>Emoji</div>
  );
});

EmojiPicker2.displayName = 'EmojiPicker2';

export default EmojiPicker2;

