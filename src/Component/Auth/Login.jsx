import {useRef} from "react";

function Login({handleLogin})
{
    const email=useRef("")
    const password=useRef("")
    const onsubmit=(e)=>{
        e.preventDefault()
        handleLogin(email.current.value,password.current.value);
        email.current.value=""
        password.current.value=""
    }

    return(
        <form className="login" onSubmit={onsubmit}>
            <h2>login</h2>
            <input type="Email" required ref={email} placeholder="Enter Email" />
            <input type="password" required ref={password} placeholder="Enter password" />
            <button>Log In</button>
        </form>
    )
}
export default Login;