import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/modules/core/components/pagination"


interface Props {
    lastPage: number
}

export const PaginationButtons = ({ lastPage }: Props) => {

    const arr = Array.from({ length: lastPage }, (_, i) => i + 1);

    return (
        <Pagination className="mt-6 justify-start">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious to="#" />
                </PaginationItem>

                {
                    arr.map((page) => (
                        <PaginationItem key={page}>
                            <PaginationLink to="#">{page}</PaginationLink>
                        </PaginationItem>
                    ))
                }

                <PaginationItem>
                    <PaginationNext to="#" />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    )
}
