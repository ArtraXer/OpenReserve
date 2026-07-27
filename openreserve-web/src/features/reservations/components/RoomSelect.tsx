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
        <Select value={value} onValueChange={(value) => onChange(value ?? "")}>
            <SelectTrigger className="w-full h-auto py-2.5">
                <SelectValue placeholder="Selecciona una sala">
                    {selectedRoom && (
                        <div className="flex items-center gap-2.5 flex-1">
                            <span className="font-medium">{selectedRoom.name}</span>
                            <span className="ml-auto text-sm text-muted-foreground">Hasta {selectedRoom.capacity} personas</span>
                        </div>
                    )}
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