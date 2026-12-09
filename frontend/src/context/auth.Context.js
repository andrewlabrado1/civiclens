import { createContext, useContext } from "react"

// Create shared auth context
export const Authcontext = createContext(null)

// Custom hook for accesssing auth
export function useAuth(){
    const context = useContext(Authcontext)

    if(context === null) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        )
    }
    return context
}
