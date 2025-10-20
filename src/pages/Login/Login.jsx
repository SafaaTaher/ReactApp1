import "./Login.css"
import { useState } from "react";
import TheHeader from "../../components/TheHeader/TheHeader";
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { useContext } from "react";
import UserContext from "../../context/userContext";
import { useNavigate } from "react-router";

//controlled component
const UserInitialValues =   {
      userName: "",
      userEmail: "",
      userPassword: "",
    };
function Login(){

  const navigate = useNavigate();

  const {IsLoggedIn , setIsLoggedIn , myName} = useContext(UserContext);
  console.log("~ Login ~ {IsLoggedIn , setIsLoggedIn , myName} : " ,
    IsLoggedIn ,
    setIsLoggedIn ,
    myName
    );
  const [userData , setuserData] = useState(UserInitialValues);
  
  const handleChange = (e) => {
    const {name , value} = e.target;
    console.log({name , value});
    setuserData(
      prev => 
      (
        { 
          ...prev , [name]: value
        }
      )

    );
  };
  const handleSubmit = (e)=> {
    console.log("Redirected to Product Details after 2s ");
    e.preventDefault();
    // sending data
    // ...
    // reset data
    // setuserData(UserInitialValues); //هحطها لو عاوزة اخلى الأماكن تفضى بعد ما بعمل سبميت
    setIsLoggedIn(true);
    setTimeout( ()=>{
      navigate('/productdetails/20')
    } , 2000);
     console.log("User data submitted:", userData);
  
  };


  return(
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="user-name">User Name</label>
        <input type="text" name="userName" id="user-name" onChange={handleChange} value= {userData.userName}/>
      </div>
      <div>
        <label htmlFor="user-email" >User Email</label>
        <input type="email" name="userEmail" id="user-email" onChange={handleChange} value= {userData.userEmail}/>
      </div>
      <div>
        <label htmlFor="user-password">User Password</label>
        <input type="password" name="userPassword" id="user-password" onChange={handleChange} value= {userData.userPassword}/>
      </div>
      <button>Submit</button>
    </form>
  );
}
export default Login;