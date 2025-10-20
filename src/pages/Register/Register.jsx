import TheHeader from "../../components/TheHeader/TheHeader";
import "./register.css";



function Register(){

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData); // بيحول الداتا اللى راجعة ل اوبجيكت
    console.log("handleSubmit ==> Data:", data);
    // e.target.reset();

  }

  return(
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="user-name">User Name</label>
        <input type="text" name="userName" id="user-name" />
      </div>
      <div>
        <label htmlFor="user-email" >User Email</label>
        <input type="email" name="userEmail" id="user-email"/>
      </div>
      <div>
        <label htmlFor="user-password">User Password</label>
        <input type="password" name="userPassword" id="user-password" />
      </div>
      <button type="submit">Submit</button>
    </form>
    
  );
}
export default Register;