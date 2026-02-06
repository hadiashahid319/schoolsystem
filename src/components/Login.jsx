import styles from "./Login.module.css";
import sideImg from "../assets/logined.jpg";
import logo from "../assets/logo.png"; 

export default function Login() {
  return (
    <div className={styles.container}>
      {/* Login Box */}
      <div className={styles.loginBox}>
        {/* Logo */}
        <div className={styles.logo}>
          <img src={logo} alt="School System Logo" />
        </div>
        {/* Welcome Text */}
        <p style={{fontFamily:"-apple-system" , fontWeight:"bold",color:"black", fontSize:"40px", paddingTop:"0px"}}>Welcome Back!</p>
        {/* Login Form */}
        <form>
          <label style={{fontFamily:"-apple-system" , fontWeight:"bold",color:"black", fontSize:"15px", paddingTop:"0px"}}>Email ID</label>
          <input type="email" placeholder="Enter email" />
          <label style={{fontFamily:"-apple-system" , fontWeight:"bold",color:"black", fontSize:"15px", paddingTop:"0px"}}>Password</label>
          <input type="password" placeholder="********" />
          <a href="#">Forgot Password?</a>
          <button type="submit">Log In</button>
        </form>

      </div>

    </div>
  );
}
