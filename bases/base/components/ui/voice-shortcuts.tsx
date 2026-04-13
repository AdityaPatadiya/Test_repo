import React from 'react';

type VoiceShortcutsProps = {
  id: string;
  name: string;
  label: string;
};

const VoiceShortcuts = React.forwardRef<HTMLDivElement, VoiceShortcutsProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="small-circle" data-id={id} data-name={name} data-label={label}></div>
  );
});

VoiceShortcuts.displayName = 'VoiceShortcuts';

export default VoiceShortcuts;

