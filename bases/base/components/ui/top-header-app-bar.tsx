import React from 'react';

const TopHeaderAppBar = () => {
  return (
    <header className="site-header" data-id="14e5d8cdb38d" data-name="top-header-app-bar" data-label="Top Header / App Bar" data-section="Top Header / App Bar">
      <div className="container">
        <div className="header-left" style={{ position: 'relative' }}>
          <div className="section-label" aria-hidden="true">TOP HEADER</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="logo-square" data-id="421c5e07d8f5" data-name="header-logo" data-label="Logo"></div>
            <div className="logo-bar" data-id="99a6f30f4e45" data-name="header-workspace-name" data-label="Workspace name"></div>
          </div>
          <div className="anno logo" data-id="1de004c6a666" data-name="anno-header-workspace" data-label="Workspace label">Workspace</div>
        </div>

        <div className="header-center">
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
            <input className="search-input" data-id="4e25a1a06ea5" data-name="header-search" data-label="Search Bar" aria-label="Search workspace" />
            <div className="anno search" data-id="bc7054774e56" data-name="anno-header-search" data-label="Search workspace">Search workspace</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopHeaderAppBar;
