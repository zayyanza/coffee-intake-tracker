import { useState } from "react";
import Authentication from "./Authentication";
import Modal from "./Modal";
import { Button } from "./ui/button";
import { useAuth } from "@/context/AuthContext";

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const [showModal, setShowModal] = useState<boolean>(false);

    const { globalUser, logout } = useAuth();

    const header = (
        <header>
            <div className="flex justify-between">
                <h1 className="text-5xl font-bold tracking-wide p-8">Coffee Tracker</h1>
                {globalUser ?
                    (<Button onClick={() => { logout() }} className="m-8 hover:scale-105">
                        <p>Log Out</p>
                        <i className="fa-solid fa-mug-hot"></i>
                    </Button>) :
                    (<Button onClick={() => { setShowModal(true) }} className="m-8 hover:scale-105">
                        <p>Sign up Free</p>
                        <i className="fa-solid fa-mug-hot"></i>
                    </Button>)
                }
            </div>

        </header>
    )

    const footer = (
        <footer>

        </footer>
    )
    return (
        <>
            {showModal &&
                <Modal handleCloseModal={() => setShowModal(false)}>
                    <Authentication handleCloseModal={() => setShowModal(false)}></Authentication>
                </Modal>}
            {header}
            <main>
                {children}
            </main>
            {footer}
        </>
    )
}