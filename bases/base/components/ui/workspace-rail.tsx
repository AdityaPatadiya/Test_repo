import React from 'react';

const WorkspaceRail = () => {
  return (
    <aside className="left-rail" data-id="30f7fb3dbc51" data-name="workspace-rail" data-label="Workspace Rail" data-section="Workspace Rail">
      <div className="section-label">WORKSPACE RAIL</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', width: '100%' }}>
        <div className="rail-icon" data-id="b876a1715b55" data-name="rail-home" data-label="Workspace home"></div>
        <div className="rail-icon" data-id="3de645f5ba48" data-name="rail-app-1" data-label="App shortcut"></div>
        <div className="rail-icon" data-id="beb5d27af2b5" data-name="rail-app-2" data-label="App shortcut"></div>
        <div className="rail-icon" data-id="0dc255c65a5c" data-name="rail-app-3" data-label="App shortcut"></div>
        <div className="rail-icon" data-id="1406f8ff1fd9" data-name="rail-app-4" data-label="App shortcut"></div>
        <div className="rail-add" data-id="05dbf6fd1cc1" data-name="rail-add" data-label="Add app / create"></div>
      </div>
      <div className="rail-bottom" data-id="d2289f0efb77" data-name="rail-profile" data-label="Status / profile"></div>
      <div className="anno left-rail" data-id="277a011c4fb9" data-name="anno-rail" data-label="Workspace actions">Workspace • Apps • Add • Profile</div>
    </aside>
  );
};

export default WorkspaceRail;
