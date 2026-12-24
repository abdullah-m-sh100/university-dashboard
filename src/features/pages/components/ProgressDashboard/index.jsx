// DashboardCards.jsx
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { activeUsersData, growth, totalUsersData } from '../../../../data/users';
import { useLanguage } from '../../../../i18n/useLanguage';
import './style.css';

const first = (list) => list[0];
const last = (list) => list[list.length - 1];

const activeNow = last(activeUsersData).value;
const activeGrowth = growth(activeUsersData[activeUsersData.length - 2].value, activeNow);
const totalNow = last(totalUsersData).count;
const totalGrowth = growth(first(totalUsersData).count, totalNow);

// Shared look for both charts
const chartMargin = { top: 10, right: 24, left: 0, bottom: 0 };
const axisProps = {
  axisLine: false,
  tickLine: false,
  tick: { fontSize: 12, fill: 'var(--text-light)' },
};
const xAxisProps = { ...axisProps, dataKey: 'name', tickMargin: 10, height: 34 };
const yAxisProps = { ...axisProps, width: 46 };
const signed = { signDisplay: 'always' };
const cursor = { stroke: 'var(--border-strong)', strokeWidth: 1 };
const activeDot = { r: 5, stroke: 'var(--bg-secondary)', strokeWidth: 2 };

const ChartTooltip = ({ active, payload, label }) => {
  const { dir, formatNumber } = useLanguage();
  if (!active || !payload?.length) return null;
  const { name, value, color } = payload[0];

  return (
    <div className="chart-tooltip" dir={dir}>
      <p className="chart-tooltip__label">{label}</p>
      <p className="chart-tooltip__row">
        <span className="chart-tooltip__key" style={{ background: color }} />
        <strong>{formatNumber(value)}</strong> {name}
      </p>
    </div>
  );
};

const ActiveUsersCard = () => {
  const { t, formatMonth, formatNumber, formatPercent } = useLanguage();
  const data = activeUsersData.map((item) => ({ ...item, name: formatMonth(item.month) }));

  return (
    <section className="card">
      <div className="card-header">
        <h2>{t('charts.activeUsers')}</h2>
        <span className="period">{t('charts.thisYear')}</span>
      </div>
      <div className="card-value">
        {formatNumber(activeNow)}{' '}
        <span className="trend up">↑ {formatPercent(activeGrowth)}</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={data} margin={chartMargin}>
            <defs>
              <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-violet)" stopOpacity={0.2} />
                <stop offset="100%" stopColor="var(--chart-violet)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border-light)" vertical={false} />
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} domain={[0, 2000]} ticks={[0, 500, 1000, 1500, 2000]} tickFormatter={(value) => formatNumber(value)} />
            <Tooltip content={<ChartTooltip />} cursor={cursor} />
            <Area
              type="monotone"
              dataKey="value"
              name={t('charts.activeUsersUnit')}
              stroke="var(--chart-violet)"
              strokeWidth={2}
              fill="url(#colorActive)"
              activeDot={activeDot}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="card-footer">
        <span>{t('charts.vsLastMonth', { growth: formatPercent(activeGrowth, 1, signed) })}</span>
        <span className="detail-link">{t('charts.details')}</span>
      </div>
    </section>
  );
};

const TotalUsersCard = () => {
  const { t, formatNumber, formatPercent } = useLanguage();
  const data = totalUsersData.map((item) => ({
    ...item,
    name: t('charts.week', { number: item.week }),
  }));

  return (
    <section className="card">
      <div className="card-header">
        <h2>{t('charts.totalUsers')}</h2>
        <span className="period">{t('charts.last4Weeks')}</span>
      </div>
      <div className="card-value">
        {formatNumber(totalNow)}{' '}
        <span className="trend up">↑ {formatPercent(totalGrowth)}</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={230}>
          <LineChart data={data} margin={chartMargin}>
            <CartesianGrid stroke="var(--border-light)" vertical={false} />
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} domain={[2400, 2700]} ticks={[2400, 2500, 2600, 2700]} tickFormatter={(value) => formatNumber(value)} />
            <Tooltip content={<ChartTooltip />} cursor={cursor} />
            <Line
              type="monotone"
              dataKey="count"
              name={t('charts.totalUsersUnit')}
              stroke="var(--chart-teal)"
              strokeWidth={2}
              dot={{ r: 4, fill: 'var(--chart-teal)', stroke: 'var(--bg-secondary)', strokeWidth: 2 }}
              activeDot={activeDot}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="card-footer">
        <span>{t('charts.vs4Weeks', { growth: formatPercent(totalGrowth, 1, signed) })}</span>
        <span className="detail-link">{t('charts.details')}</span>
      </div>
    </section>
  );
};

const DashboardCards = () => {
  return (
    <div className="charts-grid">
      <ActiveUsersCard />
      <TotalUsersCard />
    </div>
  );
};

export default DashboardCards;
