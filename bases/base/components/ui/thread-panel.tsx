import React from 'react';

type ThreadPanelProps = React.HTMLProps<HTMLElement>;

const ThreadPanel = React.forwardRef<HTMLElement, ThreadPanelProps>(function ThreadPanel(props, ref) {
  return (
    <aside ref={ref} className="thread-panel" data-id="29b2010f9892" data-name="thread-panel" data-label="Thread Panel" data-section="Thread Panel" {...props}>
      <div className="section-label">THREAD PANEL</div>
      <div className="thread-header" data-id="3cdbe4ca6a57" data-name="thread-header" data-label="Thread header">
        <div style={{ width: '160px', height: '16px', background: 'var(--bar)', borderRadius: '3px' }}></div>
        <div style={{ marginLeft: 'auto', width: '24px', height: '24px', background: 'var(--shape)', borderRadius: '50%' }}></div>
      </div>
      <div className="thread-messages" data-id="85a8de87fbe4" data-name="thread-messages" data-label="Thread messages">
      </div>
      <div className="thread-composer" data-id="a09faba6b368" data-name="thread-composer" data-label="Thread composer">
        <div style={{ width: '40px', height: '40px', background: 'var(--shape)', borderRadius: '50%' }}></div>
        <div style={{ flex: 1, height: '40px', background: 'var(--shape)', borderRadius: '8px', marginLeft: '8px' }}></div>
        <div style={{ width: '36px', height: '36px', background: 'var(--muted)', borderRadius: '8px', marginLeft: '8px' }}></div>
      </div>
    </aside>
  );
});

ThreadPanel.displayName = 'ThreadPanel';

export default ThreadPanel;
