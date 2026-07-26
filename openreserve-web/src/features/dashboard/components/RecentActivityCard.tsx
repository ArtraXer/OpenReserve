import { Activity } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { type DashboardActivity, getActivityIcon } from '@/features/dashboard/types/dashboard.types';

import { formatRelativeDateTime } from '@/lib/date';

interface RecentActivityCardProps {
    activities: DashboardActivity[];
}

function RecentActivityCard({ activities }: RecentActivityCardProps) {
    return (
        <Card className="h-fit">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Actividad reciente
                </CardTitle>
            </CardHeader>
            <CardContent>
                {activities.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No hay actividad reciente.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {activities.map((activity, index) => {
                            const Icon = getActivityIcon(activity.type);

                            return (
                                <div
                                    key={activity.id}
                                    className={`flex gap-3 rounded-lg border p-3 transition-color ${index === 0
                                        ? 'border-primary/10 bg-primary/3'
                                        : ''
                                        }`}
                                >
                                    <div className="flex flex-col items-start">
                                        <p className="font-medium flex items-center gap-2">
                                            <Icon className="h-4 w-4 text-primary" />
                                            {activity.title}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {activity.description}
                                        </p>

                                        <p className="text-xs text-muted-foreground">
                                            {formatRelativeDateTime(activity.createdAt)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export default RecentActivityCard;