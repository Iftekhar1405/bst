import { Navigate, useNavigate } from "@tanstack/react-router"
import React, { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "~/context/auth/context"

export enum Mode {
    Self = 'self',
    Vendor = 'vendor',
}


interface ModeContextType {
    mode: Mode
    setMode: (value: Mode) => void
}

const ModeContext = createContext<ModeContextType | undefined>(undefined)

export const ModeProvider = ({ children }: { children: React.ReactNode }) => {
    const [mode, setModeState] = useState<Mode>(() => {
        if (typeof window !== "undefined") {
            return (localStorage.getItem("mode") as Mode) || Mode.Vendor
        }
        return Mode.Vendor
    })

    const { accountUser } = useAuth()

    const navigate = useNavigate()

    const setMode = (value: Mode) => {
        setModeState(value)
        localStorage.setItem("mode", value)
        if (value == Mode.Vendor) {
            navigate({ to: '/' })
        } else {
            navigate({ to: '/' })
        }
    }

    useEffect(() => {
        const savedMode = localStorage.getItem("mode") as Mode
        if (savedMode && accountUser?.vendorId?.isSelfModeAllowed) {
            setModeState(savedMode)
        } else if (accountUser?.vendorId?.isSelfModeAllowed) {
            setModeState(accountUser.vendorId.defaultMode)
        } else {
            setModeState(Mode.Vendor)
        }

    }, [])

    return (
        <ModeContext.Provider value={{ mode, setMode }}>
            {children}
        </ModeContext.Provider>
    )
}

export const useMode = () => {
    const context = useContext(ModeContext)
    if (!context) {
        throw new Error("useMode must be used within a ModeProvider")
    }
    return context
}
