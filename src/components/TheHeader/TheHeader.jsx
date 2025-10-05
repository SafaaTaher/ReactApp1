import "./TheHeader.css"
function TheHeader({headerlinks}){
  console.log("Header Props :" , headerlinks );
  return(
    <header>
      <nav>
        <ul>
          {20 * 30}; 
          {/* will display 600 in html */}
          { headerlinks.map(
            ({title , path})=>{
              return  <a href ={path}> {title}</a>
              
            }
          )

          }
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
        </ul>
      </nav>
    </header>
  );
}
export default TheHeader ;