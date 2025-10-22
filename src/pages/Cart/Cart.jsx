// import { useContext } from "react";
import TheHeader from "../../components/TheHeader/TheHeader";
import  UserContext  from "../../context/UserContext";
import { useSelector } from "react-redux";

function Cart(){
  //  const { user } = useContext(UserContext);
  const {value : counterValue} = useSelector(
    ({counter})=> counter
  );
  
   return(
    <>
     <h2>Cart Page</h2>
      <p>counter :  {counterValue}</p>
    </>
    
  );
}
export default Cart;