import React from 'react';

const AttachFile2 = React.forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>((props, ref) => {
  return <div ref={ref} className="anno composer-left" data-id="35f4baabe84b" data-name="anno-attach" data-label="Attach file" {...props} />;
});

AttachFile2.displayName = 'AttachFile2';

export default AttachFile2;
