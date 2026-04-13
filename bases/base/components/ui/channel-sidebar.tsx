import React from 'react';

const ChannelSidebar = () => {
  return (
    <nav className="channel-sidebar" data-id="66882597efb3" data-name="channel-sidebar" data-label="Channel Sidebar" data-section="Channel Sidebar">
      <div className="section-label">CHANNEL SIDEBAR</div>
      <input className="sidebar-search" data-id="9fd1369b0c90" data-name="sidebar-search" data-label="Search channels" />
      <div className="anno sidebar-top" data-id="3323dda2c842" data-name="anno-sidebar-search" data-label="Search channels">Search channels</div>
      <div style={{ marginTop: '12px' }}>
        <div className="sidebar-section-label" data-id="c32be72c8f4b" data-name="channels-heading" data-label="Channels heading"></div>
        <div className="channels-list" data-id="14eda4ef7a9f" data-name="channels-list" data-label="Channels list">
          <div className="anno channels-list" data-id="eaa67d44f3c6" data-name="anno-channels-list" data-label="Channels list">Channels list (single block)</div>
        </div>
      </div>
      <div style={{ marginTop: '12px' }}>
        <div className="sidebar-section-label" style={{ width: '140px', height: '18px', background: 'var(--bar)', borderRadius: '3px', marginBottom: '12px' }}></div>
        <div className="directs-list" data-id="4f8738ad67cd" data-name="directs-list" data-label="Direct messages list">
        </div>
      </div>
    </nav>
  );
};

export default ChannelSidebar;
