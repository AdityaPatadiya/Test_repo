import React from 'react';

type AboutHeaderProps = {
  id: string;
  name: string;
  label: string;
};

const AboutHeader = React.forwardRef<HTMLDivElement, AboutHeaderProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="right-header" data-id={id} data-name={name} data-label={label}></div>
  );
});

AboutHeader.displayName = 'AboutHeader';

export default AboutHeader;

