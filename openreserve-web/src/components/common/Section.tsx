interface SectionProps {
    title: string;
    children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
    return (
        <section className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">
                {title}
            </h2>

            {children}
        </section>
    );
}

export default Section;