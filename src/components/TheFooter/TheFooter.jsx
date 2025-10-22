import { Container } from "react-bootstrap";
import classes from "./TheFooter.module.css"
function TheFooter(props){
  // console.log("TheFooter ~ props :" + props);
  return (
    <footer className={classes["fhcolor"]}>
      <Container>
        <p className="text-center">React Project CopyRights</p>
      </Container>
      { props.from && <p>This component is a child of {props.from} </p> }
      { props.children && <p>This component is a child of {props.children} </p> }
    </footer>
  );
}
export default TheFooter ;