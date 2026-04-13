import React from 'react';

const MainContentArea = React.forwardRef<HTMLMainElement>((props, ref) => {
  return (
    <main ref={ref} className="main-area" data-id="4f5d77e86042" data-name="main-content" data-label="Main Content Area" data-section="Main Content Area">
      <div className="main-header" style={{ position: 'relative' }}>
        <div className="section-label">MAIN CONTENT AREA</div>
        <div className="title-line" data-id="507ef994bf3f" data-name="channel-title" data-label="Channel title"></div>
        <div className="subtitle-line" data-id="bf0329ae30c3" data-name="channel-subtitle" data-label="Channel subtitle" style={{ marginLeft: '12px' }}></div>
        <div className="actions" style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
          <div className="icon-circle" data-id="ea1dac2217f7" data-name="channel-action-1" data-label="Channel action"></div>
          <div className="icon-circle" data-id="6ae2a8135e8e" data-name="channel-action-2" data-label="Channel action"></div>
        </div>
      </div>
      <div className="content-card" data-id="507d74a0dc8e" data-name="message-stream-card" data-label="Message stream">
        <div className="anno main-stream" data-id="fc2986aaa0c3" data-name="anno-message-stream" data-label="Message stream">Message stream</div>
      </div>
    </main>
  );
});

export default MainContentArea;
