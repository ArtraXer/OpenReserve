import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import { generateTimeSlots } from '@/lib/time';

interface TimeSelectProps {
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

function TimeSelect({ value, onChange, placeholder = "Selecciona una hora" }: TimeSelectProps) {
    const timeSlots = generateTimeSlots();

    return (
        <Select value={value} onValueChange={(value) => onChange(value ?? "")}>
            <SelectTrigger className="w-full">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
                {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                        {slot}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default TimeSelect;