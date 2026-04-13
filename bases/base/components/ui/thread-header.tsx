import React from 'react';

type ThreadHeaderProps = React.HTMLProps<HTMLDivElement>;

const ThreadHeader = React.forwardRef<HTMLDivElement, ThreadHeaderProps>(function ThreadHeader(props, ref) {
  return (
    <div ref={ref} className="thread-header" data-id="3cdbe4ca6a57" data-name="thread-header" data-label="Thread header" {...props}>
      <div style={{ width: '160px', height: '16px', background: 'var(--bar)', borderRadius: '3px' }}></div>
      <div style={{ marginLeft: 'auto', width: '24px', height: '24px', background: 'var(--shape)', borderRadius: '50%' }}></div>
    </div>
  );
});

ThreadHeader.displayName = 'ThreadHeader';

export default ThreadHeader;
