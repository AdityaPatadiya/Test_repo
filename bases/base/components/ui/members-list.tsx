import React from 'react';

type MembersListProps = {
  id: string;
  name: string;
  label: string;
};

const MembersList = React.forwardRef<HTMLDivElement, MembersListProps>(({ id, name, label }, ref) => {
  return (
    <div ref={ref} className="members-list" data-id={id} data-name={name} data-label={label}></div>
  );
});

MembersList.displayName = 'MembersList';

export default MembersList;

