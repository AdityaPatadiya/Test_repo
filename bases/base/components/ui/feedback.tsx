import React from 'react';

type FeedbackProps = React.HTMLProps<HTMLDivElement>;

const Feedback = React.forwardRef<HTMLDivElement, FeedbackProps>(function Feedback(props, ref) {
  return (
    <div ref={ref} className="footer-icon" data-id="23f281859e41" data-name="footer-feedback" data-label="Feedback" {...props} />
  );
});

Feedback.displayName = 'Feedback';

export default Feedback;
