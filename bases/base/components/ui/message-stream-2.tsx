import React from 'react';

const MessageStream2 = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="anno main-stream" data-id="fc2986aaa0c3" data-name="anno-message-stream" data-label="Message stream" {...props} />;
});

MessageStream2.displayName = 'MessageStream2';

export default MessageStream2;
