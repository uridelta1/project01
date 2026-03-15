'use client';
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {axios} from 'axios'


export default function LogInPage(){
    const [user,setUser] = React.useState({
        email:"",
        password:"",
        
    })

    const onLogIn = async()=>{

    }

    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2" >
            <h1>
                Log in 
            </h1>
            <hr />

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
            <button onClick={onLogIn}
             className="p-2 border bg-white text-black  border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600" type="submit" >
                Log In</button>
                <Link href="/signup">Visit Sign Up page </Link>
        </div>
    )
}