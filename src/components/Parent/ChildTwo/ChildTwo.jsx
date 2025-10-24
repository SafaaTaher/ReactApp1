import React from 'react';

function ChildTwo  (props){
  console.log("ChildTwo Props : ", props);
  return (
    <div>
      <h2>Child Two Component</h2>
    </div>
  );
}

export default React.memo(ChildTwo);
