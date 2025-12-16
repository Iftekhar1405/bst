import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export const Search = ({
    searchPlaceholder, setSearchTerm,
    totalDocCount, setDebouncedTerm, searchTerm,
}: {
    searchPlaceholder: string, setSearchTerm: (s: string) => void, totalDocCount: number,
    setDebouncedTerm: (s: string) => void, searchTerm: string
}) => {

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedTerm(searchTerm)
        }, 500)

        return () => clearTimeout(handler)
    }, [searchTerm])



    return (
        <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 mb-4">
            <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-80"
            />

            <Badge variant="secondary" className="px-4 py-2 text-sm">Total Docs: {totalDocCount}</Badge>


        </div>
    )
}


interface PaginationProps {
    totalDocs: number;
    limit: number;
    hasPrevPage: boolean;
    hasNextPage: boolean;
    page?: number | undefined;
    totalPages: number;
    offset?: number;
    prevPage?: number | null | undefined;
    nextPage?: number | null | undefined;
    pagingCounter?: number;
    meta?: any;
    setPage: (p: string) => void,
    setLimit: (n: string) => void
}

export const Pagination = (props: PaginationProps) => {

    const { totalPages, page, setPage, limit, setLimit, totalDocs } = props
    const [currentPage, setCurrentPage] = useState(page ? page + '' : '1')
    const cPage = page ? +page : 1

    const handleChangeLimit = (val: number) => {
        setPage("1");
        setLimit(val.toString())
    }

    useEffect(() => {
        setCurrentPage(page ? page + '' : '1')
    }, [page])

    const handlePageChange = (val: string) => {
        setCurrentPage(val)
        if (!val) {
            setPage("1")
        }
        else {
            const newPage = +val
            if (newPage >= 1 && newPage <= totalPages) {
                setPage(newPage.toString())
            } else {
                // setCurrentPage('1')
                setPage(totalPages.toString())
            }
        }

    }

    const pageLimit = [5, 10, 25, 50, 100]
    return (
        <div className="w-full flex flex-col sm:flex-row justify-end items-start sm:items-center gap-4 p-4 mt-4">
            <div className="flex items-center gap-2 flex-wrap">
                <Button size="icon" variant="ghost" onClick={() => handlePageChange('1')} disabled={cPage <= 1}>
                    <ChevronsLeft />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => handlePageChange((cPage - 1).toString())} disabled={cPage <= 1}>
                    <ChevronLeft />
                </Button>

                <span className="text-sm">Page <strong>{cPage}</strong> of <strong>{totalPages}</strong></span>

                <Button size="icon" variant="ghost" onClick={() => handlePageChange((cPage + 1).toString())} disabled={cPage >= totalPages}>
                    <ChevronRight />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => handlePageChange(totalPages.toString())} disabled={cPage >= totalPages}>
                    <ChevronsRight />
                </Button>

                <div className="flex items-center gap-1">
                    <span className="text-sm">Go To:</span>
                    <form onSubmit={(e) => {
                        e.preventDefault()
                        handlePageChange(currentPage)
                    }}>
                        <Input
                            type="number"
                            className="w-16 h-8"
                            min={1}
                            value={currentPage}
                            onChange={(e) => setCurrentPage(e.target.value)}
                        />
                    </form>
                </div>

                {limit && (
                    <Select value={`${limit}`} onValueChange={(val) => handleChangeLimit(Number(val))}>
                        <SelectTrigger className="w-[130px] h-8">
                            <SelectValue placeholder={`Show ${limit}`} />
                        </SelectTrigger>
                        <SelectContent>
                            {pageLimit.map((lim) => (
                                <SelectItem key={lim} value={`${lim}`}>
                                    Show {lim}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
            </div>
        </div>

    )


}






