
import { coffeeOptions } from "@/utils";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { useState } from "react";
import Modal from "./Modal";
import Authentication from "./Authentication";
import { useAuth } from "@/context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

interface CoffeeFormProps {
    isAuthenticated: boolean
}


export default function CoffeeForm({ isAuthenticated }: CoffeeFormProps) {
    const [showCoffeeTypes, setShowCoffeeTypes] = useState<boolean>(false);
    const [selectedCoffee, setSelectedCoffee] = useState<string | null>(null);
    const [coffeeCost, setCoffeeCost] = useState<number>(0);
    const [hour, setHour] = useState<number>(0);
    const [min, setMin] = useState<number>(0);
    const [showModal, setShowModal] = useState<boolean>(false);

    const { globalData, setGlobalData, globalUser } = useAuth();

    async function handleSubmitForm() {
        if (!isAuthenticated) {
            setShowModal(true);
            return
        }

        if (!selectedCoffee) {
            return
        }

        try {
            const newGlobalData = { ...(globalData || {}) }

            const nowTime = Date.now()
            const timeToSubtract = (hour * 60 * 60 * 1000) + (min * 60 * 1000)
            const timestamp = nowTime - timeToSubtract

            newGlobalData[timestamp] = {
                name: selectedCoffee,
                cost: coffeeCost
            }

            setGlobalData(newGlobalData)

            const userRef = doc(db, 'users', globalUser!.uid);
            await setDoc(userRef, {
                [timestamp]: {
                    name: selectedCoffee,
                    cost: coffeeCost
                }
            }, { merge: true })

            setSelectedCoffee(null);
            setHour(0);
            setMin(0);
            setCoffeeCost(0);
        } catch (e) {
            if (e instanceof Error) {
                console.log(e.message);
            } else {
                console.log(String(e));
            }
        }
    }


    return (
        <>
            {showModal &&
                <Modal handleCloseModal={() => { setShowModal(false) }}>
                    <Authentication handleCloseModal={() => setShowModal(false)}></Authentication>
                </Modal>}
            <div className="flex gap-4 pl-8 mt-8">
                <i className="fa-solid fa-pencil text-4xl" />
                <h2 className="text-4xl font-bold">Start Tracking Today</h2>
            </div>
            <h4 className="text-2xl font-semibold pl-8 mt-8">Select Coffee Type</h4>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 w-full p-8">
                {coffeeOptions.slice(0, 5).map((option, index) => (
                    <Button onClick={() => {
                        setSelectedCoffee(option.name);
                        setShowCoffeeTypes(false);
                    }} className={"flex-col items-center justify-center w-80 h-40 hover:scale-105 transition" + (option.name === selectedCoffee ? " scale-105 border-blue-500 border-3" : "")} key={index}>
                        <h4 className="text-2xl font-semibold">{option.name}</h4>
                        <p className="font-semibold text-xl">{option.caffeine} mg</p>
                    </Button>
                ))}
                <Button onClick={() => {
                    setShowCoffeeTypes(true);
                    setSelectedCoffee(null);
                }} className={"flex-col items-center justify-center w-80 h-40 hover:scale-105" + (showCoffeeTypes ? " scale-105 border-blue-500 border-3" : "")}>
                    <h4 className="text-2xl font-semibold">Other</h4>
                    <p className="font-semibold text-xl">n/a</p>
                </Button>
            </div>

            {showCoffeeTypes && (
                <Select value={selectedCoffee || undefined} onValueChange={setSelectedCoffee}>
                    <SelectTrigger className="mx-8 w-[200px] h-10" size="default">
                        <SelectValue placeholder="Select a Coffee"></SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Coffees</SelectLabel>
                            {coffeeOptions.map((coffee, index) => (
                                <SelectItem value={coffee.name} key={index}>{coffee.name} {coffee.caffeine} mg</SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            )}

            <h4 className="text-2xl font-semibold pl-8 mt-8">Add a cost (USD)</h4>
            <Input className="mx-8 my-4 w-100" type="number" placeholder="5.00" value={coffeeCost} onChange={(e) => setCoffeeCost(parseInt(e.target.value))}></Input>

            <h4 className="text-2xl font-semibold pl-8 mt-8">Times since consumption</h4>
            <div className="flex gap-16 mx-8 my-4">
                <div className="flex flex-col gap-4">
                    <h5 className="text-xm font-semibold">Hours</h5>
                    <Select value={String(hour)} onValueChange={(val) => {
                        setHour(parseInt(val))
                    }}>
                        <SelectTrigger className=" w-120 h-10" size="default">
                            <SelectValue placeholder="Select Hours"></SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Hours</SelectLabel>
                                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map((hour, index) => (
                                    <SelectItem value={String(hour)} key={index}>{hour}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex flex-col gap-4">
                    <h5 className="text-xm font-semibold">Mins</h5>
                    <Select value={String(min)} onValueChange={(val) => {
                        setMin(parseInt(val))
                    }}>
                        <SelectTrigger className=" w-120 h-10" size="default">
                            <SelectValue placeholder="Select Mins"></SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Minutes</SelectLabel>
                                {[0, 5, 10, 15, 30, 45].map((min, index) => (
                                    <SelectItem value={String(min)} key={index}>{min}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <Button onClick={handleSubmitForm} className="mx-8 my-4 hover:scale-105 transition active:scale-95">Add Entry</Button>
        </>
    )
}