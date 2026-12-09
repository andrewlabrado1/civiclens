import{ Navigate, useLocation } from "react-router"

import { useAuth } from "../context/auth.Context"

function ProtectedRoute({ children }) {
    // Get auth from Authprovider
    const { auth } = useAuth()

    //remember the page the user tried to access
    const location = useLocation()
    // allow acces when a session exisits
    if(auth) {
        return children
    }
    // redirect unauthenticated users to login
    return(
        <Navigate
            to="/login"
            replace
            state={{ from: location}}
        />
    )
}

export default ProtectedRoute