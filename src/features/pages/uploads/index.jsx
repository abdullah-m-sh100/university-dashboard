import DataSection from "../../../components/DataSection";
import StatusBadge from "../../../components/StatusBadge";
import { uploads } from "../../../data/uploads";
import { useLanguage } from "../../../i18n/useLanguage";
import useLocalRows from "../../../i18n/useLocalRows";

const columns = [
  {
    header: "columns.file",
    accessor: "name",
    sortable: true,
    render: (row) => <bdi className="cell-strong">{row.name}</bdi>,
  },
  { header: "columns.uploadedBy", accessor: "uploadedBy", sortable: true },
  { header: "columns.type", accessor: "type", sortable: true },
  { header: "columns.size", accessor: "size", sortKey: "sizeKb", sortable: true },
  { header: "columns.date", accessor: "date", sortKey: "uploadedAt", sortable: true },
  {
    header: "columns.status",
    accessor: "status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const localize = (row, { translateName, translateTerm, formatSize, formatDate }) => ({
  uploadedBy: translateName(row.uploadedBy),
  type: translateTerm(row.type),
  size: formatSize(row.sizeKb),
  date: formatDate(row.uploadedAt),
});

export default function UploadsPage() {
  const { t } = useLanguage();

  return (
    <DataSection
      title={t("uploads.title")}
      rows={useLocalRows(uploads, localize)}
      columns={columns}
      searchKeys={["name", "uploadedBy", "type"]}
      searchPlaceholder={t("uploads.search")}
      statuses={["Ready", "Processing", "Failed"]}
    />
  );
}
