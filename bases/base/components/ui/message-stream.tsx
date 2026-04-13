import React from 'react';

const MessageStream = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="content-card" data-id="507d74a0dc8e" data-name="message-stream-card" data-label="Message stream" {...props} />;
});

MessageStream.displayName = 'MessageStream';

export default MessageStream;
