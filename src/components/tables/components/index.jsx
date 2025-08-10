import { useState } from 'react';
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table';
import '../styles/index.scss';

const DataTable = ({ data, columns, className = '', onRowClick }) => {
    const [sorting, setSorting] = useState([]);
    const [globalFilter, setGlobalFilter] = useState('');
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 20,
    });

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            globalFilter,
            pagination,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    const getSortIcon = (column) => {
        if (!column.getCanSort()) return null;

        if (column.getIsSorted() === 'asc') {
            return (
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 15l7-7 7 7' />
                </svg>
            );
        }
        if (column.getIsSorted() === 'desc') {
            return (
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                </svg>
            );
        }
        return (
            <svg className='w-4 h-4 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 15l7-7 7 7' />
            </svg>
        );
    };

    return (
        <div className={`data-table ${className}`}>
            <div className='data-table__container'>
                <table className='data-table__table'>
                    <thead className='data-table__header'>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id} onClick={header.column.getToggleSortingHandler()}>
                                        <div className='header-content'>
                                            <span>
                                                {flexRender(header.column.columnDef.header, header.getContext())}
                                            </span>
                                            <div
                                                className={`sort-icon ${
                                                    header.column.getIsSorted() ? 'sort-icon--active' : ''
                                                }`}
                                            >
                                                {getSortIcon(header.column)}
                                            </div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody className='data-table__body'>
                        {table.getRowModel().rows.map((row) => (
                            <tr
                                key={row.id}
                                onClick={() => onRowClick && onRowClick(row.original)}
                                className={onRowClick ? 'data-table__row--clickable' : ''}
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className='data-table__pagination'>
                <div className='data-table__pagination-info'>
                    <span>
                        Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
                        {Math.min(
                            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                            table.getFilteredRowModel().rows.length
                        )}{' '}
                        of {table.getFilteredRowModel().rows.length} results
                    </span>
                </div>

                {table.getPageCount() > 1 && (
                    <div className='data-table__pagination-controls'>
                        <button
                            className='data-table__pagination-btn'
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Previous
                        </button>

                        <div className='data-table__pagination-pages'>
                            {Array.from({ length: table.getPageCount() }, (_, i) => (
                                <button
                                    key={i}
                                    className={`data-table__pagination-page ${
                                        table.getState().pagination.pageIndex === i
                                            ? 'data-table__pagination-page--active'
                                            : ''
                                    }`}
                                    onClick={() => table.setPageIndex(i)}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        <button
                            className='data-table__pagination-btn'
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DataTable;
