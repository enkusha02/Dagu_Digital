import React from 'react';
import { Search, Plus } from 'lucide-react';

/**
 * DataTable Component
 * Reusable table with search filtering, record count, action header, and responsive styling.
 */
export const DataTable = ({
  title,
  subtitle,
  searchPlaceholder = 'Search...',
  searchValue,
  onSearchChange,
  onAddNew,
  addNewLabel = 'Add New',
  columns = [],
  data = [],
  renderRow,
  emptyMessage = 'No records found.',
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      
      {/* Header with Title and Search/Action Controls */}
      <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#063D69] tracking-tight">{title}</h2>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] placeholder-slate-400 focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC] transition-colors"
            />
          </div>

          {/* Add New Button */}
          {onAddNew && (
            <button
              onClick={onAddNew}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#0064AC] hover:bg-[#063D69] text-white text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>{addNewLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#F3F8FC] border-b border-slate-200 text-[#063D69] font-bold">
              {columns.map((col, index) => (
                <th
                  key={index}
                  className={`py-3 px-4 sm:px-6 font-semibold uppercase tracking-wider text-[11px] ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  } ${col.className || ''}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.length > 0 ? (
              data.map((item, index) => renderRow(item, index))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-12 text-center text-slate-400 text-sm"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer / Summary */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Showing {data.length} total entries</span>
        <span className="text-[#0064AC] font-medium">Digital Dagu Academic Management</span>
      </div>

    </div>
  );
};

export default DataTable;
