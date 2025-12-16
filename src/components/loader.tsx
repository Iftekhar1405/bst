import { Loader2 } from "lucide-react"



export const Loader = () => {
    return <div className="flex w-[100%] h-[100%] justify-center items-center">
        <Loader2 className="animate-spin"/>
    </div>
}