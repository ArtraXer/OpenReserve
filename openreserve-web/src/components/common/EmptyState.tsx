interface EmptyStateProps {
    title: string;
    description: string;
}

function EmptyState({ title, description }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border py-12 text-center">
            <h3 className="text-lg font-semibold">
                {title}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
                {description}
            </p>
        </div>
    );
}

export default EmptyState;