import React from 'react';

type Help2Props = React.HTMLProps<HTMLDivElement>;

const Help2 = React.forwardRef<HTMLDivElement, Help2Props>(function Help2(props, ref) {
  return (
    <div ref={ref} className="footer-icon" data-id="42c08ef6e98d" data-name="footer-help" data-label="Help" {...props} />
  );
});

Help2.displayName = 'Help2';

export default Help2;
