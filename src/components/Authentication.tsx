import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { useAuth } from "@/context/AuthContext";

interface AuthenticationProps {
    handleCloseModal: () => void;
}

export default function Authentication({handleCloseModal}: AuthenticationProps) {
    const { signup, login } = useAuth()
    const [isRegistration, setIsRegistration] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isAuthenticating, setIsAuthenticating] = useState(false)
    const [error, setError] = useState(null);

    async function handleAuthenticate() {
        if (!email || !email.includes('@') || !password || password.length < 6 || isAuthenticating) {
            return
        }

        try {
            setIsAuthenticating(true);
            setError(null);

            if (isRegistration) {
               await signup(email, password)
            } else {
                await login(email,password)
            }
            handleCloseModal();
        } catch (e) {
            console.log(e.message);
            setError(e.message);
        } finally {
            setIsAuthenticating(false)
        }

        return;
    }

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>{isRegistration ? "Sign up" : "Login"}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                
                                <label htmlFor="email">Email</label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value) }}
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <label htmlFor="password">Password</label>
                                    <a
                                        href="#"
                                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                    >
                                        Forgot your password?
                                    </a>
                                </div>
                                <Input id="password" type="password" value={password}
                                    onChange={(e) => { setPassword(e.target.value) }} required />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <CardDescription>{error && (<p className="text-red-600">{error}</p>)}</CardDescription>
                    <CardDescription>
                        {isRegistration ? (
                            <>
                                Already have an account?{" "}
                                <button
                                    onClick={() => setIsRegistration(false)}
                                    className="text-blue-600 hover:underline"
                                >
                                    Log in
                                </button>
                            </>
                        ) : (
                            <>
                                Don&apos;t have an account?{" "}
                                <button
                                    onClick={() => setIsRegistration(true)}
                                    className="text-blue-600 hover:underline"
                                >
                                    Sign up
                                </button>
                            </>
                        )}
                    </CardDescription>
                    <Button type="submit" className="w-full" onClick={handleAuthenticate}>
                        {isRegistration ? "Sign up" : "Login"}
                    </Button>
                </CardFooter>
            </Card>
        </>
    )
}