import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import { routes } from '@/router/routes';

function NotFoundPage() {
    return (
        <div className="flex items-center justify-center h-screen">
            <Card className="w-[400px]">
                <CardContent className="flex flex-col items-center justify-center gap-6 p-8">
                    <h1 className="text-4xl font-bold">404</h1>
                    <p className="text-lg text-muted-foreground">Page not found</p>
                    <Button>
                        <Link to={routes.dashboard}>
                            Go back to home
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

export default NotFoundPage;