import TheFooter from "../../components/TheFooter/TheFooter";
import TheHeader from "../../components/TheHeader/TheHeader";
import { Outlet } from "react-router";
import UserProvider from "../../context/UserProvider";

function MainLayout() {
  return (
    
      <UserProvider>
        <TheHeader />
        <main>
          <Outlet />  
        </main>
        <TheFooter />
      </UserProvider>
    
  );
}
export default MainLayout;
