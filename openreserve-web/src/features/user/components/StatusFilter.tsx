import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

function StatusFilter() {
    return (
        <Select>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Estado del usuario" />
            </SelectTrigger>

            <SelectContent>
                <SelectItem value="ALL">Todos los usuarios</SelectItem>
                <SelectItem value="ACTIVE">Activos</SelectItem>
                <SelectItem value="DISABLED">Deshabilitados</SelectItem>
                <SelectItem value="BANNED">Bloqueados</SelectItem>
            </SelectContent>
        </Select>
    )
}

export default StatusFilter;