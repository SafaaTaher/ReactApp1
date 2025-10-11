
import "./TheHeader.css"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import { Link, NavLink } from "react-router";


const NavLinks = [
  {path:"/" ,name:"Home"},
  {path:"/cart" ,name:"Cart"},
  {path:"/category" ,name:"Category"},
  {path:"/login" ,name:"Login"},
  {path:"/productdetails" ,name:"ProductDetails"},
  {path:"/register" ,name:"Register"},
];
function TheHeader(){

  // return(
  //   <header>
  //     <nav>
  //       <ul>
  //         {NavLinks.map(
  //             ({title , path}) =>{
  //               return(
  //                 <li key={path}>
  //                   <a href={path}>{title}</a>
  //                 </li>
  //                 );
  //             }
  //           )
  //         }
  //       </ul>
  //     </nav>
  //   </header>
  // );

  return (
    <header>
      <Container>
        <nav>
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