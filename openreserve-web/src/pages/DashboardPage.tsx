import StatCard from '@/components/common/StatCard';
import PageHeader from '../components/common/PageHeader';
import { Building2, CalendarDays } from 'lucide-react';
import Section from '@/components/common/Section';

function DashboardPage() {
    return (
        <div>
            <PageHeader
                title="Dashboard"
                description="Resumen general del sistema."
            />

            <Section title="Resumen">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Salas"
                        value={0}
                        icon={Building2}
                    />

                    <StatCard
                        title="Reservas"
                        value={0}
                        icon={CalendarDays}
                    />
                </div>
            </Section>
        </div>
    );
}

export default DashboardPage;