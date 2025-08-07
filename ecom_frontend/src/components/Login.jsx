import "./Login.css";
import axios from "axios";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const Login = ()=>{
    const uname = useRef(null);
    const upwd = useRef(null);
    const navigate = useNavigate();
    const login = async(e)=>{
        e.preventDefault();
        const {data} = await axios.post("http://localhost:8000/login",{
            username: uname.current.value,
            password: upwd.current.value       
        });
        data === "login success" ? navigate("/dashboard") : navigate("/error");
    }
    return(
        <div className="login-wrapper">
            <form onSubmit={login}>
                <fieldset className="login-fieldset">
                    <legend>Login</legend>
                    <label htmlFor="uname" className="login-label">User Name</label>
                    <input
                        id="uname"
                        ref={uname}
                        type="text"
                        className="login-input"
                        placeholder="Enter your user name"
                        autoComplete="username"
                        required
                    />
                    <label htmlFor="upwd" className="login-label">Password</label>
                    <input
                        id="upwd"
                        ref={upwd}
                        type="password"
                        className="login-input"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />
                    <button type="submit" className="login-button">Login</button>
                </fieldset>
            </form>
        </div>
    )
}

export default Login;
