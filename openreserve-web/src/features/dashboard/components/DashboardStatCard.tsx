import type { ReactNode } from 'react';

import { Card, CardContent } from '@/components/ui/card'

interface DashboardStatCardProps {
    title: string;
    value: number;
    icon: ReactNode;
}

function DashboardStatCard({ title, value, icon }: DashboardStatCardProps) {
    return (
        <Card>
            <CardContent className="flex items-center justify-between py-5 px-6">
                <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                        {title}
                    </p>

                    <h2 className="text-6xl font-bold tracking-tight">
                        {value.toLocaleString('es-ES')}
                    </h2>
                </div>

                <div className="rounded-full bg-primary/5 p-2.5 text-primary shrink-0">
                    {icon}
                </div>
            </CardContent>
        </Card>
    );
}

export default DashboardStatCard;