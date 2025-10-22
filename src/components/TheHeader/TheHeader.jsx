
import { useContext } from "react";
import classes from "./TheHeader.module.css"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import { Link, NavLink } from "react-router";
import UserContext from "../../context/UserContext";


const NavLinks = [
  {path:"/" ,name:"Home"},
  {path:"/cart" ,name:"Cart"},
  {path:"/category" ,name:"Category"},
  {path:"/login" ,name:"Login"},
    {path:"/products" ,name:"Products"},
  // {path:"/productdetails" ,name:"ProductDetails"},
  {path:"/register" ,name:"Register"},
  {path:"/admin" ,name:"Admin"},
];
function TheHeader(){

  const userData = useContext(UserContext);
  console.log("userData ---> ",userData);
  return (
    <header className={classes["fhcolor"]}>
      <Container>
        <nav className={classes["custom-nav"]}>
          <ul className="nav-list">
            {
            NavLinks.map(
              ({path,name}) => {
                return (
                  <li key={path} className="nav-item">
                  <NavLink to={path}>
                    {name}
                  </NavLink>
                </li>
                );
              }
            )
            }
          </ul>
        </nav>
      </Container>
    </header>
  );
}
export default TheHeader ;