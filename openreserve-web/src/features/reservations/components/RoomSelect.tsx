import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import useRooms from '@/features/rooms/hooks/useRooms';

interface RoomSelectProps {
    value: string;
    onChange: (value: string) => void;
}

function RoomSelect({ value, onChange }: RoomSelectProps) {
    const { rooms } = useRooms();

    const selectedRoom = rooms.find(room => room.id === value);

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-full">
                <SelectValue>
                    {selectedRoom?.name ?? "Selecciona una sala"}
                </SelectValue>
            </SelectTrigger>

            <SelectContent>
                {rooms.map((room) => (
                    <SelectItem key={room.id} value={room.id}>
                        {room.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default RoomSelect;