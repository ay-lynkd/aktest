import { Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';

// Dynamic import of recharts to avoid loading it in main bundle
const ChartsModule = lazy(() => import('./ChartsModule'));

interface DynamicAreaChartProps {
  data: Array<Record<string, number | string>>;
  dataKey: string;
  xAxisKey: string;
  color?: string;
  height?: number;
}

interface DynamicPieChartProps {
  data: Array<{ name: string; value: number; color?: string }>;
  height?: number;
}

function ChartLoader() {
  return (
    <div className="h-64 flex items-center justify-center">
      <Loader2 className="w-6 h-6 animate-spin text-accent-600" />
    </div>
  );
}

export function DynamicAreaChart({ 
  data, 
  dataKey, 
  xAxisKey, 
  color = '#0891b2',
  height = 250 
}: DynamicAreaChartProps) {
  return (
    <Suspense fallback={<ChartLoader />}>
      <ChartsModule
        type="area"
        data={data}
        dataKey={dataKey}
        xAxisKey={xAxisKey}
        color={color}
        height={height}
      />
    </Suspense>
  );
}

export function DynamicPieChart({ 
  data, 
  height = 200 
}: DynamicPieChartProps) {
  return (
    <Suspense fallback={<ChartLoader />}>
      <ChartsModule
        type="pie"
        data={data}
        height={height}
      />
    </Suspense>
  );
}

// Re-export chart data types for convenience
export type { DynamicAreaChartProps, DynamicPieChartProps };
