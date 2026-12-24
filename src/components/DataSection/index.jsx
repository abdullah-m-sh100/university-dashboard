import { useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import Pagination from "../Pagination";
import Table from "../Table";
import TableHeader from "../TableHeader";
import "./style.css";

const PAGE_SIZE = 10;

// Accents and Arabic letter variants should not get in the way of a search:
// "etudiant" finds "étudiant" and "احمد" finds "أحمد"
const normalize = (value) =>
  String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");

/* Table panel with search, status filter, sorting and pages.
   Column headers are message keys; rows are already in the current language. */
export default function DataSection({
  title,
  rows,
  columns,
  searchKeys,
  searchPlaceholder,
  statuses,
  children,
}) {
  const { t, compare } = useLanguage();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(1);

  const query = normalize(search.trim());
  let visible = rows.filter(
    (row) =>
      (!status || row.status === status) &&
      (!query || searchKeys.some((key) => normalize(row[key]).includes(query))),
  );

  if (sort) {
    const direction = sort.direction === "asc" ? 1 : -1;
    const getValue = (row) =>
      sort.key === "status" ? t(`status.${row.status}`) : row[sort.key];
    const compareRows = (a, b) =>
      typeof a === "number" && typeof b === "number" ? a - b : compare(a, b);
    visible = [...visible].sort((a, b) => compareRows(getValue(a), getValue(b)) * direction);
  }

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageRows = visible.slice(start, start + PAGE_SIZE);

  // Any change to the list goes back to its first page
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };
  const handleStatus = (value) => {
    setStatus(value);
    setPage(1);
  };
  const handleSort = (key) => {
    setSort((prev) => ({
      key,
      direction: prev?.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
    setPage(1);
  };

  return (
    <section className="card-panel">
      <TableHeader
        title={title}
        search={search}
        searchPlaceholder={searchPlaceholder}
        onSearch={handleSearch}
        status={status}
        statuses={statuses}
        onStatus={handleStatus}
      >
        {children}
      </TableHeader>
      <Table
        columns={columns.map((column) => ({ ...column, header: t(column.header) }))}
        data={pageRows}
        sort={sort}
        onSort={handleSort}
        emptyMessage={t(rows.length > 0 ? "table.noResults" : "table.empty")}
      />
      <Pagination
        startEntry={visible.length ? start + 1 : 0}
        endEntry={start + pageRows.length}
        totalEntries={visible.length}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </section>
  );
}
