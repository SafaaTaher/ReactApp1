import { useContext } from "react";
import TheHeader from "../../components/TheHeader/TheHeader";
import  UserContext  from "../../context/UserContext";

function Cart(){
   const { user } = useContext(UserContext);
  return(
    <>
     <h2>Cart Page</h2>
      <p>User name from context: {user}</p>
    </>
    
  );
}
export default Cart;