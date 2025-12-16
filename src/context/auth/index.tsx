import Cookies from "js-cookie"
import { Loader2 } from "lucide-react"
import { useCallback, useEffect, useMemo, useState } from "react"
import AuthBasic from "~/features/login-page"
import { AuthContext } from "./context"
import { useNavigate } from "@tanstack/react-router"
import { find, pick } from "lodash"
import { useAuthMutation } from "services/auth.service"
import { toast } from "sonner"

type AccountType = "bst" | "vendor" | "client"

type User = {
    accessToken: string,
    allAccounts: any []
    account: {
        _id: string,
        name: string,
        email: string,
        accountType: AccountType,
        contact: string,
        createdAt: string,
        hardwareRestrictions: string[],
        status: string,
        vendorId?: {
            _id: string,
            vendorName: string,
            subdomain: string,
        },
        ipRestrictions: string[],
        isLoginOtp: boolean
    }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>()
    const navigate = useNavigate()

    const [accountUser, setAccountUser] = useState<User['account'] | null>(null)
    const [accountType, setAccountType] = useState<User['account']['accountType'] | null>(null)

    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [checkedAuth, setCheckedAuth] = useState<boolean>(false)

    const setActiveAccount = useCallback((data: User['account']) => {        
        setAccountUser(data)
        setAccountType(data?.accountType)        
    }, [])

    const changeActiveAccount = useCallback((data: User['account']) => {
        localStorage.setItem('activeAccount', data._id)
        sessionStorage.removeItem('user')
        window.open("/", "_self")
    }, [])

    const _setActiveAccount = useCallback((data: User) => {
        // const activeAct = localStorage.getItem('activeAccount')
        // let account = null
        // if(activeAct){
            // account = data.allAccounts && Array.isArray(data.allAccounts) && find(data.allAccounts, a => a._id === activeAct )
        // }
        // if(!account){
            // account = data.account
        // }
        localStorage.setItem('activeAccount', data.account._id)
        setActiveAccount(data.account)
        
    }, [setActiveAccount])


    const { mutate, isPending, isError } = useAuthMutation({
        onSuccess: (data: any) => {
            login(data, false)
        },
        onError: (data) => {
            toast.error(data.message);
        },
        onSettled: () => {
            setCheckedAuth(true)
        }
    });

    const login = useCallback((data: User, shouldNavigate=true) => {
        Cookies.set('bststudio', JSON.stringify(pick(data, ['accessToken'])), {
            expires: 12,
            // secure:true,
            sameSite: "strict"
        })
        sessionStorage.setItem('user', JSON.stringify(data))
        if(shouldNavigate){
            navigate({ to: "/" })
        }
        setUser(data)        
        _setActiveAccount(data)
    }, [_setActiveAccount])

    const logout = useCallback(() => {
        Cookies.remove('bststudio')
        setUser(null)
        setAccountUser(null)
        setAccountType(null)
        sessionStorage.removeItem('user')
        // navigate({ to: "/login" })
    }, [])

    const contextValue = useMemo(() => {
        return {
            user,
            setUser,
            isLoading,
            login,
            logout,
            accountUser,
            accountType,
            setActiveAccount,
            changeActiveAccount
        }
    }, [user, setUser, isLoading, login, logout, accountUser, accountType, setActiveAccount, changeActiveAccount])

    useEffect(() => {
        const cookie = Cookies.get('bststudio')
        if (cookie) {
            const data = JSON.parse(cookie)
            const token = data.accessToken
            const userData = sessionStorage.getItem('user')
            
            if(userData && userData !== 'undefined'){
                const user = JSON.parse(userData)
                setUser(user)        
                _setActiveAccount(user)
                setCheckedAuth(true)

            }else{
                mutate({rtoken: token})
            }
        }else{
            setCheckedAuth(true)
        }        
    }, [_setActiveAccount, mutate])

    return (
        <AuthContext.Provider value={contextValue}>
            {
                checkedAuth ? user ? children :
                    <Login /> : <Loader />
            }
        </AuthContext.Provider>
    )
}

const Login = () => {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <AuthBasic />
        </div>
    )
}

const Loader = () => {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="w-10 h-10 animate-spin" />
        </div>
    )
}