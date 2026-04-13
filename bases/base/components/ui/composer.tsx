import React from 'react';

const Composer = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="composer" data-id="e6445cd02517" data-name="composer" data-label="Composer" data-section="Composer" {...props} />;
});

Composer.displayName = 'Composer';

export default Composer;
