import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';

import { UserStatus, getUserStatusLabel } from '@/types/domain/user';

interface StatusFilterProps {
    value: UserStatus | "ALL";
    onValueChange: (value: UserStatus | "ALL") => void;
}

function StatusFilter({ value, onValueChange }: StatusFilterProps) {
    return (
        <Select value={value} onValueChange={onValueChange}>
            <SelectTrigger className="w-[180px]">
                {value === "ALL" ? "Todos los estados" : getUserStatusLabel(value)}
            </SelectTrigger>

            <SelectContent>
                <SelectItem value="ALL">Todos los usuarios</SelectItem>

                <SelectItem value={UserStatus.ACTIVE}>
                    {getUserStatusLabel(UserStatus.ACTIVE)}
                </SelectItem>

                <SelectItem value={UserStatus.DISABLED}>
                    {getUserStatusLabel(UserStatus.DISABLED)}
                </SelectItem>

                <SelectItem value={UserStatus.BANNED}>
                    {getUserStatusLabel(UserStatus.BANNED)}
                </SelectItem>
            </SelectContent>
        </Select>
    )
}

export default StatusFilter;