import React from 'react';

const Reactions2 = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="anno reaction" data-id="c08349c19828" data-name="anno-reaction" data-label="Reactions" {...props} />;
});

Reactions2.displayName = 'Reactions2';

export default Reactions2;
