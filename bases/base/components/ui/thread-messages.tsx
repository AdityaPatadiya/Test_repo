import React from 'react';

type ThreadMessagesProps = React.HTMLProps<HTMLDivElement>;

const ThreadMessages = React.forwardRef<HTMLDivElement, ThreadMessagesProps>(function ThreadMessages(props, ref) {
  return (
    <div ref={ref} className="thread-messages" data-id="85a8de87fbe4" data-name="thread-messages" data-label="Thread messages" {...props}>
    </div>
  );
});

ThreadMessages.displayName = 'ThreadMessages';

export default ThreadMessages;
