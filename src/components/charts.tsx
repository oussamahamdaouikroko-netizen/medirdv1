// Recharts wrappers themed to the Medirdv design system.
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useI18n } from '@/i18n';
import { formatDZD } from '@/lib/utils';

const COLORS = ['#1d66f0', '#06c0ae', '#f59e0b', '#8b5cf6', '#ef4444', '#10b981', '#3b82f6', '#f97316'];

const AXIS = { stroke: 'hsl(var(--muted-foreground))', fontSize: 11 };
const GRID = 'hsl(var(--border) / 0.6)';

function ChartTooltip({ active, payload, label, isMoney }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-card px-3 py-2 text-xs shadow-lift">
      <p className="mb-1 font-semibold">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="flex items-center gap-1.5 text-muted-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.fill }} />
          {p.name}: <span className="font-semibold text-foreground">{isMoney ? formatDZD(p.value, 'fr') : p.value}</span>
        </p>
      ))}
    </div>
  );
}

export function TrendAreaChart({
  data,
  xKey,
  yKey,
  height = 240,
  money,
}: {
  data: any[];
  xKey: string;
  yKey: string;
  height?: number;
  money?: boolean;
}) {
  const { lang } = useI18n();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
        <defs>
          <linearGradient id="gradPrimary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d66f0" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#1d66f0" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} tickLine={false} axisLine={false} minTickGap={24} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} width={44} />
        <Tooltip content={<ChartTooltip isMoney={money} />} cursor={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.25 }} />
        <Area
          type="monotone"
          dataKey={yKey}
          name={yKey}
          stroke="#1d66f0"
          strokeWidth={2.5}
          fill="url(#gradPrimary)"
          animationDuration={900}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function LoadBarChart({ data, xKey, yKey, height = 240 }: { data: any[]; xKey: string; yKey: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} width={34} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'hsl(var(--primary) / 0.06)' }} />
        <Bar dataKey={yKey} name={yKey} fill="#06c0ae" radius={[7, 7, 3, 3]} animationDuration={900} maxBarSize={38} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RevenueLineChart({ data, xKey, yKey, height = 260 }: { data: any[]; xKey: string; yKey: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} tickLine={false} axisLine={false} minTickGap={16} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} width={58} />
        <Tooltip content={<ChartTooltip isMoney />} cursor={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.25 }} />
        <Line
          type="monotone"
          dataKey={yKey}
          name={yKey}
          stroke="#1d66f0"
          strokeWidth={3}
          dot={{ r: 4, fill: '#1d66f0', strokeWidth: 0 }}
          activeDot={{ r: 6 }}
          animationDuration={900}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function SpecialtyPieChart({ data, height = 260 }: { data: { specialty: string; count: number }[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="count"
          nameKey="specialty"
          innerRadius={62}
          outerRadius={95}
          paddingAngle={3}
          animationDuration={900}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
        <Legend
          verticalAlign="bottom"
          height={44}
          formatter={(value) => <span style={{ color: 'hsl(var(--muted-foreground))', fontSize: 11 }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function StatusDonut({
  data,
  labels,
  height = 240,
}: {
  data: { status: string; count: number }[];
  labels: Record<string, string>;
  height?: number;
}) {
  const palette: Record<string, string> = {
    completed: '#10b981',
    confirmed: '#1d66f0',
    pending: '#f59e0b',
    cancelled: '#94a3b8',
    rejected: '#ef4444',
    reschedule_requested: '#06c0ae',
  };
  const shaped = data.map((d) => ({ ...d, name: labels[d.status] || d.status }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={shaped} dataKey="count" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3} animationDuration={900}>
          {shaped.map((d) => (
            <Cell key={d.status} fill={palette[d.status] || '#1d66f0'} stroke="none" />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
        <Legend
          verticalAlign="bottom"
          height={40}
          formatter={(value) => <span style={{ color: 'hsl(var(--muted-foreground))', fontSize: 11 }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
