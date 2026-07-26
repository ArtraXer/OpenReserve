import { LoaderCircle } from 'lucide-react';

interface LoaderProps {
    text?: string;
}

function Loader({ text = "Cargando..." }: LoaderProps) {
    return (
        <div className="flex h-full items-center justify-center">
            <LoaderCircle className="h-8 w-8 animate-spin" />
            <p className="text-sm text-muted-foreground">
                {text}
            </p>
        </div>
    );
}

export default Loader;
