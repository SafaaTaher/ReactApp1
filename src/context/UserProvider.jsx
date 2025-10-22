import { Children, useState } from "react";
import UserContext from "./UserContext";
import { useEffect } from "react";

function UserProvider({children}){
  const [IsLoggedIn , setIsLoggedIn] = useState(false);

  useEffect(
    ()=>{
      //save login state in cokie / LocalStorage
    },[IsLoggedIn]
  );

  return (
    <UserContext.Provider value={ {IsLoggedIn , setIsLoggedIn , myName:"safaa"} }>
      {children}
    </UserContext.Provider>
  );


}
export default UserProvider;