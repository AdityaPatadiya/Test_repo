import React from 'react';

type SendProps = {
  id: string;
  name: string;
  label: string;
};

const Send = React.forwardRef<HTMLDivElement, SendProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="send-btn" data-id={id} data-name={name} data-label={label}></div>
  );
});

Send.displayName = 'Send';

export default Send;

