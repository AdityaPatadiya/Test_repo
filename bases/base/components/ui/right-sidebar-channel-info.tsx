import React from 'react';

type RightSidebarChannelInfoProps = {
  id: string;
  name: string;
  label: string;
};

const RightSidebarChannelInfo = React.forwardRef<HTMLElement, RightSidebarChannelInfoProps>(({ id, name, label }, ref) => {
  return (
    <aside ref={ref} className="right-sidebar" data-id={id} data-name={name} data-label={label} data-section="Right Sidebar / Channel Info">
      <div className="section-label">RIGHT SIDEBAR</div>
      <div className="right-header" data-id="1784b96399e7" data-name="right-about" data-label="About header"></div>
      <div className="anno right-about" data-id="2723df19af2a" data-name="anno-right-about" data-label="About">About</div>
      <input className="right-search" data-id="b48ff4511fe2" data-name="right-search" data-label="Search members" />
      <div className="members-list" data-id="22d8c1e499ec" data-name="members-list" data-label="Members list"></div>
      <div className="pinned-card" data-id="3029422183c4" data-name="pinned-items" data-label="Pinned items"></div>
      <div className="pinned-card" data-id="dc3055c84452" data-name="integrations" data-label="Integrations"></div>
      <div className="toggle-pill" data-id="2ded1969aaf5" data-name="settings-toggle" data-label="Settings toggle"></div>
    </aside>
  );
});

RightSidebarChannelInfo.displayName = 'RightSidebarChannelInfo';

export default RightSidebarChannelInfo;

