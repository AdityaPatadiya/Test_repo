import React from 'react';

type AboutProps = {
  id: string;
  name: string;
  label: string;
};

const About = React.forwardRef<HTMLDivElement, AboutProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="anno right-about" data-id={id} data-name={name} data-label={label}>About</div>
  );
});

About.displayName = 'About';

export default About;

