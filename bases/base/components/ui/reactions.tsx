import React from 'react';

const Reactions = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="reaction-pill" data-id="d8a13c7ba967" data-name="reaction-pill" data-label="Reactions" {...props} />;
});

Reactions.displayName = 'Reactions';

export default Reactions;
