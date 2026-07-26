import EnumSelect from '@/components/common/EnumSelect';

import { UserRole, getUserRoleLabel } from '@/types/domain/user';

interface RoleFilterProps {
    value: UserRole | "ALL";
    onChange: (value: UserRole | "ALL") => void;
}

function RoleFilter(props: RoleFilterProps) {
    return (
        <EnumSelect
            value={props.value}
            onChange={props.onChange}
            className="w-[180px]"
            options={[
                { value: "ALL", label: "Todos los roles" },
                { value: UserRole.ADMIN, label: getUserRoleLabel(UserRole.ADMIN) },
                { value: UserRole.USER, label: getUserRoleLabel(UserRole.USER) },
            ]}
        />
    )
}

export default RoleFilter;