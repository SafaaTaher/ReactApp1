import { Children, useState } from "react";
import UserContext from "./UserContext";

function UserProvider({children}){
  const [IsLoggedIn , setIsLoggedIn] = useState(false);

  return (
    <UserContext.Provider value={ {IsLoggedIn , setIsLoggedIn , myName:"safaa"} }>
      {children}
    </UserContext.Provider>
  );


}
export default UserProvider;