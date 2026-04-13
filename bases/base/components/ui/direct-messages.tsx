import React from 'react';

const DirectMessages = React.forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div ref={ref} className="anno directs" data-id="99e204288b10" data-name="anno-directs-list" data-label="Direct messages">Direct messages (single block)</div>
  );
});

export default DirectMessages;
