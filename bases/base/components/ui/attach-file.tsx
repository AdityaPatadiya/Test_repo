import React from 'react';

const AttachFile = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="control-circle" data-id="387f57e2e68e" data-name="composer-attach" data-label="Attach file" {...props} />;
});

AttachFile.displayName = 'AttachFile';

export default AttachFile;
