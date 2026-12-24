// src/components/TableHeader/TableHeader.jsx
import { LuChevronDown, LuFilter, LuSearch } from 'react-icons/lu';
import { useLanguage } from '../../i18n/useLanguage';
import './style.css';

const TableHeader = ({
  title,
  search,
  searchPlaceholder,
  onSearch,
  status,
  statuses,
  onStatus,
  children,
}) => {
  const { t } = useLanguage();

  return (
    <div className="table-header-wrapper">
      <h1 className="table-title">{title}</h1>
      <div className="table-controls">
        <div className="search-box">
          <LuSearch className="search-icon" aria-hidden="true" />
          <input
            type="search"
            aria-label={searchPlaceholder}
            placeholder={`${searchPlaceholder}...`}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <LuFilter className="filter-box__icon" aria-hidden="true" />
          <select
            aria-label={t('table.filter')}
            value={status}
            onChange={(e) => onStatus(e.target.value)}
          >
            <option value="">{t('table.anyStatus')}</option>
            {statuses.map((item) => (
              <option key={item} value={item}>{t(`status.${item}`)}</option>
            ))}
          </select>
          <LuChevronDown className="filter-box__chevron" aria-hidden="true" />
        </div>

        {children}
      </div>
    </div>
  );
};

export default TableHeader;
