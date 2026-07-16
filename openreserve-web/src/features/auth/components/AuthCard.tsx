import type { ReactNode } from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { appConfig } from '@/config/app';

type AuthCardProps = {
    title: string;
    description: string;
    children: ReactNode;
}

function AuthCard({ title, description, children }: AuthCardProps) {
    return (
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="space-y-2 text-center">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-primary">
                        {appConfig.name}
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        {appConfig.description}
                    </p>
                </div>

                <div className="space-y-1">
                    <CardTitle className="text-2xl font-bold">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </div>
            </CardHeader>

            <CardContent>{children}</CardContent>
        </Card>
    );
}

export default AuthCard;