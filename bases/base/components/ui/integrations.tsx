import React from 'react';

type IntegrationsProps = React.HTMLProps<HTMLDivElement>;

const Integrations = React.forwardRef<HTMLDivElement, IntegrationsProps>(function Integrations(props, ref) {
  return (
    <div ref={ref} className="pinned-card" data-id="dc3055c84452" data-name="integrations" data-label="Integrations" {...props} />
  );
});

Integrations.displayName = 'Integrations';

export default Integrations;
