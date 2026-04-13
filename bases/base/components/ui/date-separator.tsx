import React from 'react';

const DateSeparator = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="date-pill" data-id="3548f9353d90" data-name="date-pill" data-label="Date separator" {...props} />;
});

DateSeparator.displayName = 'DateSeparator';

export default DateSeparator;
