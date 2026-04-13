import React from 'react';

type ThreadComposerProps = React.HTMLProps<HTMLDivElement>;

const ThreadComposer = React.forwardRef<HTMLDivElement, ThreadComposerProps>(function ThreadComposer(props, ref) {
  return (
    <div ref={ref} className="thread-composer" data-id="a09faba6b368" data-name="thread-composer" data-label="Thread composer" {...props}>
      <div style={{ width: '40px', height: '40px', background: 'var(--shape)', borderRadius: '50%' }}></div>
      <div style={{ flex: 1, height: '40px', background: 'var(--shape)', borderRadius: '8px', marginLeft: '8px' }}></div>
      <div style={{ width: '36px', height: '36px', background: 'var(--muted)', borderRadius: '8px', marginLeft: '8px' }}></div>
    </div>
  );
});

ThreadComposer.displayName = 'ThreadComposer';

export default ThreadComposer;
