import React from 'react';

type LegalHelpProps = React.HTMLProps<HTMLDivElement>;

const LegalHelp = React.forwardRef<HTMLDivElement, LegalHelpProps>(function LegalHelp(props, ref) {
  return (
    <div ref={ref} className="footer-left" data-id="23f019565a6b" data-name="footer-left" data-label="Legal & help" {...props} />
  );
});

LegalHelp.displayName = 'LegalHelp';

export default LegalHelp;
