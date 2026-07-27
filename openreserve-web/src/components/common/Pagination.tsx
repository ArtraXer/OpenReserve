import { Button } from '@/components/ui/button';

interface PaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
    const onPrevPage = () => {
        if (page > 1) {
            onPageChange(page - 1);
        }
    };

    const onNextPage = () => {
        if (page < totalPages) {
            onPageChange(page + 1);
        }
    };

    return (
        <div className="flex items-center justify-center gap-4 mt-4">
            <Button
                variant="outline"
                size="sm"
                onClick={onPrevPage}
                disabled={page <= 1}
            >
                Anterior
            </Button>

            <span className="text-sm font-medium text-muted-foreground">
                Página {page} de {totalPages}
            </span>

            <Button
                variant="outline"
                size="sm"
                onClick={onNextPage}
                disabled={page >= totalPages}
            >
                Siguiente
            </Button>
        </div>
    );
}

export default Pagination;