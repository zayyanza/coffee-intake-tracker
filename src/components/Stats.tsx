import { calculateCoffeeStats, calculateCurrentCaffeineLevel, getTopThreeCoffees, statusLevels } from "@/utils";
import { Card } from "./ui/card"
import { Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableCaption, } from "./ui/table";
import { useAuth } from "@/context/AuthContext";

interface StatCardProps{
    title: string;
    children: React.ReactNode;
    lg?: boolean
}

function StatCard({title, children, lg}: StatCardProps) {
    return (
        <Card className={'p-4' + (lg ? ' col-span-2': '')}>
            <h4 className="text-2xl font-semibold">{title}</h4>
            {children}
        </Card>
    )
}

export default function Stats() {
    const {globalData} = useAuth();
    const stats = calculateCoffeeStats(globalData!)

    const caffeineLevel = calculateCurrentCaffeineLevel(globalData!)
    const warningLevel = parseInt(caffeineLevel) < statusLevels['low'].maxLevel ?
    'low':
    parseInt(caffeineLevel) < statusLevels['moderate'].maxLevel ?
    'moderate':
    'high'

    return (
        
        <>
            <div className="mx-8 mt-8 flex gap-4">
                <i className="fa-solid fa-chart-simple text-4xl"/>
                <h2 className="text-4xl font-bold">Stats</h2>
            </div>
            <div className="px-8 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StatCard lg title="Active Caffeine Level">
                    <div className="flex gap-6 items-center">
                        <p><span className="text-3xl">{caffeineLevel}</span> mg</p>
                        <p className="text-2xl" style={{
                            color: statusLevels[warningLevel].color,
                            backgroundColor: statusLevels[warningLevel].background
                        }}>{warningLevel}</p>
                    </div>
                    <p>{statusLevels[warningLevel].description}</p>
                </StatCard>
                <StatCard title="Daily Caffeine">
                    <p><span className="text-3xl">{stats.daily_caffeine}</span> mg</p>
                </StatCard>
                <StatCard title="Avg # of Coffees">
                    <p><span className="text-3xl">{stats.average_coffees}</span></p>
                </StatCard>
                <StatCard title="Daily Cost ($)">
                    <p><span className="text-3xl">{'$ ' + stats.daily_cost}</span></p>
                </StatCard>
                <StatCard title="Total Cost ($)">
                    <p><span className="text-3xl">{'$ ' + stats.total_cost}</span></p>
                </StatCard>
            </div>

            <Table className="mx-8 my-4">
                    <TableCaption>Your Favorite Coffees</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Coffee Name</TableHead>
                            <TableHead>Number of Purchase</TableHead>
                            <TableHead>Percentage of Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                    {getTopThreeCoffees(globalData!).map((coffee, index) => (
                        <TableRow key={index}>
                            <TableCell>{coffee.coffeeName}</TableCell>
                            <TableCell>{coffee.count}</TableCell>
                            <TableCell>{coffee.percentage}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
        </>
    )
}