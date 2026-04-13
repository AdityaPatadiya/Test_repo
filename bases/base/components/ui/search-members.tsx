import React from 'react';

type SearchMembersProps = {
  id: string;
  name: string;
  label: string;
};

const SearchMembers = React.forwardRef<HTMLInputElement, SearchMembersProps>(({ id, name, label }, ref) => {
  return (
    <input ref={ref} className="right-search" data-id={id} data-name={name} data-label={label} />
  );
});

SearchMembers.displayName = 'SearchMembers';

export default SearchMembers;

