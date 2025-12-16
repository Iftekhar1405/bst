import { useQueryState } from "nuqs";
import { useState } from "react";
import { useAuthMutation } from "services/auth.service";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "~/components/ui/input-otp";
import { useAuth } from "~/context/auth/context";

export default function AuthBasic() {
    return (
        <div className="flex min-h-screen items-center justify-center p-8 bg-gray-100 w-full dark:bg-black">
            <div className="max-w-[450px] w-full">
                {/* <div className="w-full relative mb-4">
                    <img
                        src="https://ferf1mheo22r9ira.public.blob.vercel-storage.com/to-the-moon-u5UJD9sRK8WkmaTY8HdEsNKjAQ9bjN.svg"
                        alt="To the moon illustration"                                                
                        className="object-cover h-64 w-full"
                    />
                </div> */}
                <Card className="w-full border-0 shadow-lg">
                    <CardHeader className="space-y-2">
                        <CardTitle className="text-2xl font-semibold tracking-tight text-black dark:text-white">
                            Welcome to BST Studio
                        </CardTitle>
                        <CardDescription className="text-neutral-600 dark:text-neutral-400">
                            Enter your credentials to access your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pb-10">
                        <AuthForm />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


const AuthForm = () => {
    const { login } = useAuth()

    const [contact, setcontact] = useQueryState("c", { defaultValue: '' });
    const [otp, setOtp] = useState('');
    const [otpToken, setOtpToken] = useQueryState('ot', { defaultValue: '' });


    const { mutate, isPending, isError } = useAuthMutation({
        onSuccess: (data: any) => {
            if (data.mode === "otp-sent") {
                setOtpToken(data.token);
                toast.success("OTP sent successfully")
            }
            else if (data.accessToken) {
                login(data)
                setcontact("")
                setOtpToken("")
                toast.success('Login successfull')
            }
        },
        onError: (data) => {
            toast.error(data.message);
        },
    });

    const handleSendOtp = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        mutate({ contact });
    };

    const handleVerifyOtp = (e: React.FormEvent<HTMLFormElement>) => {
        e?.preventDefault?.();
        console.log(otpToken, otp);
        mutate({ otpToken, otp });
    };

    return (
        <div>
            <form onSubmit={!otpToken ? handleSendOtp : handleVerifyOtp}>
            <div className="space-y-2">
                <label
                    htmlFor="username"
                    className="text-sm font-medium text-black dark:text-white"
                >
                    Contact / Email Id
                </label>
                <div className="relative mt-2">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 flex items-center justify-center w-4 h-4">
                        @
                    </span>
                    <Input
                        type="text"
                        name="username"
                        placeholder="Contact / Email Id"
                        required
                        autoFocus
                        value={contact}
                        onChange={(e) => setcontact(e.target.value)}
                        disabled={isPending || !!otpToken}
                        className="pl-10 h-12 bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"

                    />

                </div>
                {
                    !!otpToken && (
                        <>
                            <div>
                                <label
                                    htmlFor="otp"
                                    className="text-sm font-medium text-black dark:text-white"
                                >
                                    Enter OTP to continue
                                </label>
                            </div>
                            <div className="mt-2 w-full flex items-center ">
                                <InputOTP autoFocus maxLength={4} onChange={(value) => setOtp(value)} onComplete={handleVerifyOtp} value={otp}>
                                    <InputOTPGroup>
                                        <InputOTPSlot index={0} className="h-12" />
                                        <InputOTPSlot index={1} className="h-12" />
                                    </InputOTPGroup>
                                    {/* <InputOTPSeparator /> */}
                                    <InputOTPGroup>
                                        <InputOTPSlot index={2} className="h-12" />
                                        <InputOTPSlot index={3} className="h-12" />
                                    </InputOTPGroup>
                                </InputOTP>
                            </div>
                        </>
                    )
                }
            </div>

            {/* <div className="space-y-2">
                <label className="text-sm font-medium text-black dark:text-white">
                    Password
                </label>
                <div className="relative">
                    <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        required
                        disabled={isLoading}
                        className="pl-10 h-12 bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
                    />
                </div>
            </div> */}

            {!otpToken ? (
                <Button type="submit" isLoading={isPending} className="w-full mt-10 h-12 text-base font-medium  text-white  transition-colors">
                    Send OTP
                </Button>
            ) : (
                <Button type="submit"  isLoading={isPending} className="w-full mt-10 h-12 text-base font-medium  text-white  transition-colors">
                    Verify OTP
                </Button>
            )}

            <Button onClick={()=> {
                setOtpToken("")
                setOtp("")
                setcontact("")
            }} className="w-full mt-2 text-sm" variant={"link"}>
                    Reset
                </Button>
            </form>
        </div>
    );
}
