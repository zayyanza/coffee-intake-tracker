import { Card } from "./ui/card";

export default function Hero() {
    return (
        <>
            
            <div>
                <h3 className="text-3xl font-semibold pl-8 mb-4">Try and start ...</h3>
                <p className="font-semibold pl-8">✅ Tracking over coffee</p>
                <p className="font-semibold pl-8">✅ Measuring your blood caffeine levels</p>
                <p className="font-semibold pl-8">✅ Costing and quantifying your additions</p>
            </div>

            <Card className="mx-8 my-4 px-4">
                <div className="flex items-center gap-2">
                    <i className="fa-solid fa-circle-info text-2xl"></i>
                    <h3 className="text-3xl font-bold">Did you know...</h3>
                </div>
                <h5 className="text-2xl font-semibold">That caffeine&apos;s half-life is about 5 hours?</h5>
                <p>This means that after 5 hours, half the caffeine you consumed
                is still in your system, keeping you alert longer! So if you
                drink a cup of coffee with 200 mg of caffeine, 5 hours, later,
                you&apos;ll still have about 100 mg of caffeine in your system.</p>
                
            </Card>
        </>
    )
}