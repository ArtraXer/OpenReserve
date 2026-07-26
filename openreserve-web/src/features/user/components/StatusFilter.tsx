import EnumSelect from '@/components/common/EnumSelect';

import { UserStatus, getUserStatusLabel } from '@/types/domain/user';

interface StatusFilterProps {
    value: UserStatus | "ALL";
    onChange: (value: UserStatus | "ALL") => void;
}

function StatusFilter(props: StatusFilterProps) {
    return (
        <EnumSelect
            value={props.value}
            onChange={props.onChange}
            placeholder="Todos los estados"
            options={[
                { value: "ALL", label: "Todos los estados" },
                { value: UserStatus.ACTIVE, label: getUserStatusLabel(UserStatus.ACTIVE) },
                { value: UserStatus.DISABLED, label: getUserStatusLabel(UserStatus.DISABLED) },
                { value: UserStatus.BANNED, label: getUserStatusLabel(UserStatus.BANNED) },
            ]}
            className="w-[180px]"
        />
    )
}

export default StatusFilter;