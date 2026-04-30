import { Card, CardContent } from "@mui/material"

type Props = {
    title: string
    value: string | number
    subtitle?: string
}

export default function OverviewCard({ title, value, subtitle }: Props) {
    return (
        <div className="bg-white p-3 rounded-lg shadow">
            <CardContent className="flex items-center justify-between">
                <div className='text-stat'>
                    <p className="stat-title">{title}</p>
                    <p className="stat-bold">{subtitle}</p>
                </div>
                <span className="stat-value">{value}</span>
            </CardContent>
        </div>
    )
}