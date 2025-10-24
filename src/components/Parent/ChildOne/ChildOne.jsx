import React from 'react';

function ChildOne(props)  {
  console.log('ChildOne props:', props);
  return (
    <div>
      <h1>Child One Cmponent</h1>
    </div>
  );
}

export default React.memo(ChildOne);
