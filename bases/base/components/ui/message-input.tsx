import React from 'react';

type MessageInputProps = {
  id: string;
  name: string;
  label: string;
};

const MessageInput = React.forwardRef<HTMLDivElement, MessageInputProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="input-multi" data-id={id} data-name={name} data-label={label}></div>
  );
});

MessageInput.displayName = 'MessageInput';

export default MessageInput;

