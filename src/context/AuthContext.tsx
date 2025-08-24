/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react"
import { auth, db } from "../../firebase"
import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, type User, type UserCredential } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

interface AuthProviderProps {
    children: React.ReactNode
}

interface CoffeeItem {
    name: string
    cost: number
}

interface AuthContextType {
    globalUser: User | null;
    globalData: Record<string, CoffeeItem> | null;
    setGlobalData: React.Dispatch<React.SetStateAction<Record<number, CoffeeItem> | null>>;
    isLoading: boolean;
    signup: (email: string, password: string) => Promise<UserCredential>;
    login: (email: string, password: string) => Promise<UserCredential>;
    logout: () => Promise<void>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: AuthProviderProps) {
    const [globalUser, setGlobalUser] = useState<User | null>(null);
    const [globalData, setGlobalData] = useState<Record<string, CoffeeItem> | null>(null);
    const [isLoading, setisLoading] = useState<boolean>(false);

    function signup(email: string, password: string) {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    function login(email: string, password: string) {
        return signInWithEmailAndPassword(auth, email, password)
    }

    function resetPassword(email: string) {
        return sendPasswordResetEmail(auth, email);
    }

    function logout() {
        setGlobalUser(null);
        setGlobalData(null);
        return signOut(auth);
    }

    const value = { globalUser, globalData, setGlobalData, isLoading, signup, login, logout }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            console.log("current user", user);
            setGlobalUser(user);
            if (!user) { return }

            try {
                setisLoading(true);

                const docRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(docRef);

                let firebaseData = {};
                if (docSnap.exists()) {
                    firebaseData = docSnap.data();
                    console.log(firebaseData)
                }

                setGlobalData(firebaseData)
            } catch (e) {
                if (e instanceof Error) {
                    console.log(e.message);
                } else {
                    console.log(String(e));
                }

            } finally {
                setisLoading(false)
            }
        })
        return unsubscribe;
    }, [])

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}