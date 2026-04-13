import React from 'react';

const MessageBubble = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="msg-bubble" data-id="678388b7a523" data-name="msg-bubble" data-label="Message bubble" {...props} />;
});

MessageBubble.displayName = 'MessageBubble';

export default MessageBubble;
