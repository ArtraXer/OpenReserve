interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: React.ReactNode;
}

function PageHeader({ title, description, actions }: PageHeaderProps) {
    return (
        <div className="mb-8 flex items-start justify-between">
            <h1 className="text-3xl font-bold tracking-tight">
                {title}
            </h1>

            {description && (
                <p className="mt-2 text-muted-foreground">
                    {description}
                </p>
            )}

            {actions}
        </div>
    );
}

export default PageHeader;