'use client';

import Link from "next/link";
import React,{ useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from 'axios'
import toast from "react-hot-toast";


export default function signUpPage(){
    const router = useRouter()
    const [user,setUser] = React.useState({
        email:"",
        password:"",
        username:"",
    })

    const[btnDisable , setBtnDisable]=React.useState(false)

    const [loading , setLoading]=React.useState(false)

    const onSignUp = async()=>{
        try {
            setLoading(true)
            const response =await axios.post("/api/users/signup",user)
            console.log("Sign up success",response.data);
            router.push('/login')
            
        } catch (error:any) {
            console.log('Sing up failed',error.message);
            
            toast.error(error.message)
        }
        finally{
            setLoading(false)
        }
    }


    useEffect(()=>{
        if (user.email .length > 0 &&
            user.password.length>0 &&
            user.username.length>0 ){
            setBtnDisable(false)
        }else{
            setBtnDisable(true)
        }
    },[user])

    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2" >
            <h1>
                {loading ?  "Processing" : "Sing Up"}
            </h1>
            <hr />
            <label htmlFor="username">User Name</label>
            <input type="text" id="username" value={user.username} 
            onChange={(e)=>setUser({...user, username: e.target.value})}
            placeholder="User Name"
            className="p-2 border bg-white text-black  border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600 "
                />

                        <label htmlFor="email">Email</label>
            <input type="email" id="email" value={user.email} 
            onChange={(e)=>setUser({...user, email: e.target.value})}
            placeholder="Email"
            className="p-2 border bg-white text-black  border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600 "
                />

                        <label htmlFor="password">Password</label>
            <input type="password" id="password" value={user.password} 
            onChange={(e)=>setUser({...user, password: e.target.value})}
            placeholder="Password"
            className="p-2 border bg-white text-black  border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600 "
                />
            <button onClick={onSignUp}
             className="p-2 border bg-white text-black  border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600" type="submit" >
               {btnDisable? "No sign up" : "Sign up"} </button>
                <Link href="/login">Visit Login page </Link>
        </div>
    )
}