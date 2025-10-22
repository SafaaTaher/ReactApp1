import { Container } from "react-bootstrap";
import TheHeader from "../../components/TheHeader/TheHeader";
import TheFooter from "../../components/TheFooter/TheFooter";
import { useContext } from "react";
import  UserContext  from "../../context/UserContext";
import { useDispatch, useSelector } from "react-redux";
import { decrement, decrementByAmount, increment, incrementByAmount, reset } from "../../store/counterSlice/counterSlice";


function Home() {
  const {user} = useContext(UserContext);

  const dispatch = useDispatch();
  const {value : counterValue} =useSelector(
    ({counter}) => counter
  );
  return (
    <>
    <div className="home-page">
      <h1>Welcome , {user};</h1>
      <h2>Counter : {counterValue} </h2>
    </div>
    <div className="d-flex gap-5">
      <button onClick={() => dispatch(increment())}>Increase</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>Increase by +5</button>
      <button onClick={() => dispatch(decrement())}>Decrease</button>
      <button onClick={() => dispatch(decrementByAmount(5))}>Decrease by -5</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
    </>
  );
}

export default Home;
