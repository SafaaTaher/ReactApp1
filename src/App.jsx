// import './App.module.css'
import { useEffect, useState } from "react";
import classes from "./App.module.css";

import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";

//Props Data
//array contains 4 objects
const headerLinks = [
  { title: "shop", path: "/shop" },
  { title: "On Sale", path: "/on-sale" },
  { title: "New Arrival", path: "/new-arrival" },
  { title: "Brands", path: "/brands" },
];

function App() {
  //useState Hook
  const [counter, setcounter] = useState(0);
  // const [Ftime , setFtime] = useState(true);
  //state to control the header appearence
  const [showHeader , setshowHeader] = useState(true);
  //useEffect Hook
  useEffect(
    () => {
      console.log("App mounted");
    } ,
    []
  );
  //when counter changed
  useEffect(
    () => {
      console.log("when counter changed");
      
    } ,
    [counter]
  );
  //when unmounted
    useEffect(
    () => {
      console.log("when unMounted");
      //CleanUp function
      return () => {
        console.log("component will unMount")
      } ;
    } ,
    []
  );

  const handleCounters = (type) => {
    // setcounter((prevValue) => prevValue + 5);
    // setcounter((prevValue) => prevValue + 5);
    // setcounter((prevValue) => prevValue + 5);
    // if(Ftime){
    //   setcounter((prevValue) => prevValue + 5);
    //   setcounter((prevValue) => prevValue + 5);
    //   setcounter((prevValue) => prevValue + 5);
    //   setFtime(false);
    // }
    if (type === "inc") {
      setcounter((prevValue) => prevValue + 1);
      console.log("increase button clicked");
    } else if (type === "dec") {
      setcounter((prevValue) => prevValue - 1);
      console.log("decrease button clicked");
    } else if (type === "res") {
      setcounter(0);
      // setFtime(true);
      console.log("reset button clicked");
    }
  };

  return (
    <div className={classes.app}>
    { showHeader && <TheHeader headerLinks={headerLinks} />}
      <main>
        <section>
          <h1>Hello React js</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
            repellendus necessitatibus esse illum, modi delectus libero
            accusantium quisquam rem consectetur vero, dignissimos temporibus
            repellat adipisci sint consequatur fuga nobis architecto!
          </p>
        </section>

        <section>
          <h2>Counter</h2>
          <span>{counter}</span>
          <div className="button-wrapper">
            <button onClick={() => handleCounters("inc")}>increase</button>
            <button onClick={() => handleCounters("dec")}>decrease</button>
            <button onClick={() => handleCounters("res")}>reset</button>
          </div>

          <button onClick={ () => setshowHeader(prev => !prev) }>
            Toggle Header
          </button>
        </section>
      </main>
      <TheFooter />
    </div>
  );
}

export default App;
