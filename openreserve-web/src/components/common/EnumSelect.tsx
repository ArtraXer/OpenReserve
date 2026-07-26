import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';

interface Option<T extends string> {
    value: T;
    label: string;
}

interface EnumSelectProps<T extends string> {
    value: T;
    onChange: (value: T) => void;

    placeholder?: string;

    options: Option<T>[];

    className?: string;
}

function EnumSelect<T extends string>({
    value,
    onChange,
    placeholder,
    options,
    className
}: EnumSelectProps<T>) {
    const selectedOption = options.find((option) => option.value === value);

    return (
        <Select
            value={value}
            onValueChange={(value) => onChange(value as T)}
        >
            <SelectTrigger className={className}>
                {selectedOption?.label ?? placeholder}
            </SelectTrigger>

            <SelectContent>
                {options.map((option) => (
                    <SelectItem
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}

export default EnumSelect;