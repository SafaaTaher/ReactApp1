import { Container } from "react-bootstrap";
import TheHeader from "../../components/TheHeader/TheHeader";
import TheFooter from "../../components/TheFooter/TheFooter";
import { useContext } from "react";
import  UserContext  from "../../context/UserContext";


function Home() {
  const {user} = useContext(UserContext);

  return (
    <div className="home-page">
      <h1>Welcome , {user};</h1>
    </div>
  );
}

export default Home;
