import React, { useState , useEffect} from "react";
import Registerimg from '../assets/registerimg.jpeg'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [reguser, setReguser] = useState()
    const navigate = useNavigate()
    function fetchUser() {
        const reguser = JSON.parse(localStorage.getItem("ecomUser"))
        console.log(reguser)
        setReguser(reguser)

    }
    function handleLogin(e) {
        e.preventDefault()
        if (email == reguser.email) {
            if (password == reguser.password) {
                alert("Login Successful")
                navigate("/dashboard")
            } else {
                toast.error("Wrong Password")

            }}else{
                toast.error("User not found")
            }
        }

    
    useEffect(() => {
        fetchUser()
    }, [])
    return (
        <>
            <div className="container mt-5 w-90 p-5 " style={{ backgroundColor: "#c5c8cb", height: "70vh" }}>
                <div className="row">
                    <div className="col customImg w-50">
                        <img src={Registerimg} alt="Register" />
                    </div>
                    <div className="col">
                        <h2>Login</h2>
                        <form className="form w-50" onSubmit={handleLogin}>
                            <div className="form-floating mb-3">
                                <label htmlFor="floatingInput">Email address</label>
                                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com"
                                    onChange={(e) => { setEmail(e.target.value) }} />
                            </div>
                            <div className="form-floating mb-3">
                                <label htmlFor="floatingPassword">Password</label>
                                <input type="password" className="form-control " id="floatingPassword" placeholder="Password"
                                    onChange={(e) => { setPassword(e.target.value) }} />
                            </div>
                            <button className="btn btn-primary me-3" type="submit">Login</button>
                            <Link to="/register">Don't have an account?</Link>
                        </form>
                    </div>
                </div>
            </div>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

        </>
    )
}

export default Login