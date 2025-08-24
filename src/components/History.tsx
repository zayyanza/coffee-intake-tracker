import { useAuth } from "@/context/AuthContext";
import { calculateCurrentCaffeineLevel, getCaffeineAmount, timeSinceConsumption } from "@/utils";

export default function History() {
    const {globalData} = useAuth();
    return (
        <>
            <div className="mx-8 mt-8 flex gap-4">
                <i className="fa-solid fa-timeline text-4xl"/>
                <h2 className="text-4xl font-bold">History</h2>
            </div>
            <p className="mx-8 my-4"><i>Hover for more information!</i></p>
            <div className="mx-6 my-4 flex flex-wrap gap-6">
                {Object.keys(globalData!).sort((a, b) => Number(b) - Number(a)).map((time, index) => {
                    const coffee = globalData![time]
                    const timeSinceConsume = timeSinceConsumption(Number(time))
                    const originalAmount = getCaffeineAmount(coffee.name)
                    const remainingAmount = calculateCurrentCaffeineLevel({
                    [time]: coffee
                    })

                    const summary = `${coffee.name} | ${timeSinceConsume} | $${coffee.cost} | ${remainingAmount} mg / ${originalAmount} mg`

                    return (
                    <div title={summary} key={index}>
                        <i className="fa-solid fa-mug-hot text-4xl"></i>
                    </div>
                )})}
            </div>
        </>
    )
}