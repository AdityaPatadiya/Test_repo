import React from 'react';

const MessageBubble2 = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="anno msg-bubble" data-id="e9234e9a007a" data-name="anno-bubble" data-label="Message bubble" {...props} />;
});

MessageBubble2.displayName = 'MessageBubble2';

export default MessageBubble2;
