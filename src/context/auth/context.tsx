import { createContext, useContext } from "react";

export const AuthContext = createContext<any>({})

export const useAuth = () => {
    try{
        const { user, setUser, login, logout, accountUser, accountType, setActiveAccount,changeActiveAccount } = useContext(AuthContext)
        return { user, setUser, login, logout, accountUser, accountType, setActiveAccount,changeActiveAccount }
    } catch (error) {
        console.error(error)
        throw new Error("useAuth must be used within a AuthProvider")
    }
}

