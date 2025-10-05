// import './App.module.css'
import classes from "./App.module.css";
import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";
import "./App.css";

const headerlinks =[
  {LinkName: "shop" , path: "/shop"},
  {LinkName: "On Sale" , path: "/on-sale"},
];
  

function App() {
  return (
    <div className={classes.app}>
      <TheHeader header_links={headerlinks}/>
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
      </main>
      <TheFooter />
    </div>
  );
}

export default App;
