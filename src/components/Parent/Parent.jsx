import React, { useCallback, useState } from 'react';
import ChildOne from './ChildOne/ChildOne';
import ChildTwo from './ChildTwo/ChildTwo';

function Parent () {
  const [counter , setcounter] = useState(0);
  const [counterTwo , setcounterTwo] = useState(0);

  //using this object without memoization will cause re-renders in child components
  const ComponentsData ={key : 'value'};
  //using useCallback to memoize the object and prevent unnecessary re-renders
  const MemoizedComponentsData = useCallback(
    () => {
      return ComponentsData;
    } , [counterTwo]
  );


  return (
    <div>
      <h1>Parent Component</h1>
      <p>Counter  : {counter}</p>
      <button onClick={() => setcounter((prev) => prev + 1 )}>Increment Counter +</button>
      <p>CounterTwo : {counterTwo}</p>
      <button onClick={() => setcounterTwo((prev => prev+1 ))}>Increment CounterTwo +2</button>
      
      {/* pass Data without memoization (will cause re-renders) */}
      {/* <ChildOne simpleData={ComponentsData} /> */}

      {/* pass Data with memoization (to prevent re-renders) */}
      <ChildOne simpleData={MemoizedComponentsData()} />
      <ChildTwo simpleData={MemoizedComponentsData()} />
    </div>
  );
}

export default Parent;
