// import { useEffect } from "react";
import "./TheHeader.css"


function TheHeader({headerLinks}){


  
  return(
    <header>
      <nav>
        <ul>
          {20 * 30}; 
          {/* will display 600 in html */}
          {headerLinks.map(
              ({title , path}) =>{
                return(
                  <li key={path}>
                    <a href={path}>{title}</a>
                  </li>
                  );
              }
            )
          }
        </ul>
      </nav>
    </header>
  );
}
export default TheHeader ;