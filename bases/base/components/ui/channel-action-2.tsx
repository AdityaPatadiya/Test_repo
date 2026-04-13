import React from 'react';

const ChannelAction2 = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="icon-circle" data-id="6ae2a8135e8e" data-name="channel-action-2" data-label="Channel action" {...props} />;
});

ChannelAction2.displayName = 'ChannelAction2';

export default ChannelAction2;
