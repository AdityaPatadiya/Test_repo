import React from 'react';

const DirectMessagesList = React.forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div ref={ref} className="directs-list" data-id="4f8738ad67cd" data-name="directs-list" data-label="Direct messages list">
      <div className="anno directs" data-id="99e204288b10" data-name="anno-directs-list" data-label="Direct messages">Direct messages (single block)</div>
    </div>
  );
});

export default DirectMessagesList;
