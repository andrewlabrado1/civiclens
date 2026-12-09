import { useState } from "react";
import { Authcontext } from "./auth.Context";

// Provide Auth to app
export default function AuthProvider({children}){
    // Restore previously saved auth
    const [ auth, setAuth] = useState(() => {
        try {
            const savedAuth = localStorage.getItem(
                "civiclensAuth"
            )
            if(!savedAuth){
                return null
            }
            const parsedAuth = JSON.parse(savedAuth)
            if(!parsedAuth?.user || !parsedAuth?.token){
                return null
            }
            return parsedAuth
        } catch{
            return null
        }
    })

    // Save successful login
    function  login(loginData){
        const loginAuth ={
            user: loginData.user,
            token: loginData.token,
        }
        localStorage.setItem(
            "civiclensAuth",
            JSON.stringify(loginAuth)
        )
        setAuth(loginAuth)
    }
    // Clear auth on logout
    function logout(){
        localStorage.removeItem("civiclensAuth")
        setAuth(null)
    }
    // Share auth with child components
    return (
        <Authcontext.Provider value={{ auth, login, logout }}>
            {children}
        </Authcontext.Provider>
    )
}

