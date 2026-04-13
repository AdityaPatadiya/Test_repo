import React from 'react';

type MessageInput2Props = {
  id: string;
  name: string;
  label: string;
};

const MessageInput2 = React.forwardRef<HTMLDivElement, MessageInput2Props>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="anno composer-input" data-id={id} data-name={name} data-label={label}>Message input (multi-line)</div>
  );
});

MessageInput2.displayName = 'MessageInput2';

export default MessageInput2;

