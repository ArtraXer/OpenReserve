import { Badge } from '@/components/ui/badge';

import { getReservationStatusLabel, ReservationStatus } from '@/types/domain/reservation';

interface ReservationStatusBadgeProps {
    status: ReservationStatus;
}

function ReservationStatusBadge({ status }: ReservationStatusBadgeProps) {
    const label = getReservationStatusLabel(status);

    switch (status) {
        case ReservationStatus.PENDING:
            return <Badge className='bg-amber-500 hover:bg-amber-600 text-black'> {label} </Badge>;
        case ReservationStatus.CONFIRMED:
            return <Badge className='bg-green-500 hover:bg-green-600 text-black'> {label} </Badge>;
        case ReservationStatus.CANCELLED:
            return <Badge className='bg-red-500 hover:bg-red-600 text-black'> {label} </Badge>;
        default:
            return null;
    }
}

export default ReservationStatusBadge;