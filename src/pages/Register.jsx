import Registerimg from '../assets/registerimg.jpeg'
import {Link} from 'react-router-dom'
import { useState } from 'react'

function Register() {
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
   
    function handleRegister(e){
        e.preventDefault()
         console.log(name)
         const payload={
            name:name,
            email:email,
            password:password
         }
         console.log(payload)
         localStorage.setItem("ecomUser",JSON.stringify(payload))
         }
    
    return (
        <>
            <div className="container mt-5 w-90 p-5 " style={{ backgroundColor: "#c5c8cb",height: "70vh" }}>
                <div className="row">
                <div className="col customImg w-50">
                    <img src={Registerimg} alt="Register" />
                </div>
                <div className="col">
                    <h2>Register</h2>
                    <form className="form w-50" onSubmit={handleRegister}>
                        <div className="form-floating mb-3">
                            <label htmlFor="floatingInput">Name</label>
                            <input type="text" className="form-control" id="floatingInput" placeholder="your name"
                            onChange={(e)=>setName(e.target.value)} />
                        </div>
                        <div className="form-floating mb-3">
                            <label htmlFor="floatingInput">Email address</label>
                            <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com"
                            onChange={(e)=>{setEmail(e.target.value)}} />
                        </div>
                        <div className="form-floating mb-3">
                            <label htmlFor="floatingPassword">Password</label>
                            <input type="password" className="form-control " id="floatingPassword" placeholder="Password"
                            onChange={(e)=>{setPassword(e.target.value)}} />
                        </div>
                        <button className="btn btn-primary me-3" type="submit">Register</button>
                        <Link to="/">Already have an account?</Link>
                    </form>
                </div>
                </div>
            </div>
        </>
    )
}


export default Register