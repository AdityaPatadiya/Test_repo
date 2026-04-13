import React from 'react';

type SettingsToggleProps = React.HTMLProps<HTMLDivElement>;

const SettingsToggle = React.forwardRef<HTMLDivElement, SettingsToggleProps>(function SettingsToggle(props, ref) {
  return (
    <div ref={ref} className="toggle-pill" data-id="2ded1969aaf5" data-name="settings-toggle" data-label="Settings toggle" {...props} />
  );
});

SettingsToggle.displayName = 'SettingsToggle';

export default SettingsToggle;
