// src/components/Table/Table.jsx
import { LuArrowDown, LuArrowUp, LuChevronsUpDown, LuInbox } from 'react-icons/lu';
import './style.css';

const SortIcon = ({ direction }) => {
  if (direction === 'asc') return <LuArrowUp aria-hidden="true" />;
  if (direction === 'desc') return <LuArrowDown aria-hidden="true" />;
  return <LuChevronsUpDown aria-hidden="true" />;
};

// Explicit roles keep the table readable to screen readers on phones,
// where the CSS lays each row out as a card.
const Table = ({ columns, data, sort, onSort, emptyMessage }) => {
  // sortKey is for columns that show text but sort by a number, such as dates
  const renderHeader = (column) => {
    if (!column.sortable) return column.header;
    const direction = sort?.key === (column.sortKey ?? column.accessor) ? sort.direction : null;

    return (
      <button
        type="button"
        className={`sort-btn${direction ? ' sort-btn--active' : ''}`}
        onClick={() => onSort(column.sortKey ?? column.accessor)}
      >
        {column.header}
        <SortIcon direction={direction} />
      </button>
    );
  };

  const getAriaSort = (column) => {
    if (!column.sortable || sort?.key !== (column.sortKey ?? column.accessor)) return undefined;
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  };

  return (
    <div className="table-container">
      <table className="custom-table" role="table">
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((column) => (
              <th
                key={column.accessor}
                role="columnheader"
                scope="col"
                aria-sort={getAriaSort(column)}
                style={{ width: column.width }}
              >
                {renderHeader(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={row.id ?? rowIndex} role="row">
                {columns.map((column) => (
                  <td
                    key={column.accessor}
                    role="cell"
                    data-label={column.header}
                    className={`cell cell--${column.accessor}`}
                  >
                    {column.render ? column.render(row) : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr role="row">
              <td role="cell" colSpan={columns.length} className="no-data">
                <LuInbox className="no-data__icon" aria-hidden="true" />
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
