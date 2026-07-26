import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';

import { UserRole, getUserRoleLabel } from '@/types/domain/user';

interface RoleFilterProps {
    value: UserRole | "ALL";
    onValueChange: (value: UserRole | "ALL") => void;
}

function RoleFilter({ value, onValueChange }: RoleFilterProps) {
    return (
        <Select value={value} onValueChange={onValueChange}>
            <SelectTrigger className="w-[180px]">
                {value === "ALL" ? "Todos los roles" : getUserRoleLabel(value)}
            </SelectTrigger>

            <SelectContent>
                <SelectItem value="ALL">Todos los roles</SelectItem>

                <SelectItem value={UserRole.ADMIN}>{getUserRoleLabel(UserRole.ADMIN)}</SelectItem>

                <SelectItem value={UserRole.USER}>{getUserRoleLabel(UserRole.USER)}</SelectItem>
            </SelectContent>
        </Select>
    )
}

export default RoleFilter;