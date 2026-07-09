import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { formatCurrencyCompact, REVENUE_DATA } from '../revenue-data';

const CHART_MAX = 45000;
const VIEW_WIDTH = 640;
const VIEW_HEIGHT = 220;
const MARGIN = { top: 16, right: 8, bottom: 24, left: 44 };
const PLOT_WIDTH = VIEW_WIDTH - MARGIN.left - MARGIN.right;
const PLOT_HEIGHT = VIEW_HEIGHT - MARGIN.top - MARGIN.bottom;
const BAR_WIDTH = 20;
const BASELINE_Y = MARGIN.top + PLOT_HEIGHT;

interface Bar {
  month: string;
  value: string;
  x: number;
  y: number;
  height: number;
  centerX: number;
  ariaLabel: string;
}

interface Tooltip {
  leftPercent: number;
  topPercent: number;
  month: string;
  value: string;
}

/**
 * Hand-rolled SVG bar chart (no charting library) for the fictional Revenue
 * Overview data. Single series, so it needs no legend — the card title names
 * it. Bars are the hit target; hover/focus both drive the same tooltip signal.
 */
@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  templateUrl: './revenue-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RevenueChartComponent {
  readonly viewBox = `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`;
  readonly baselineY = BASELINE_Y;
  readonly plotLeft = MARGIN.left;
  readonly plotRight = VIEW_WIDTH - MARGIN.right;
  readonly barWidth = BAR_WIDTH;

  readonly gridlines = [0, 15000, 30000, 45000].map((value) => ({
    value,
    y: BASELINE_Y - (value / CHART_MAX) * PLOT_HEIGHT,
    label: value === 0 ? '$0' : formatCurrencyCompact(value),
  }));

  readonly bars: Bar[] = REVENUE_DATA.map((point, index) => {
    const slot = PLOT_WIDTH / REVENUE_DATA.length;
    const x = MARGIN.left + index * slot + (slot - BAR_WIDTH) / 2;
    const height = (point.value / CHART_MAX) * PLOT_HEIGHT;
    return {
      month: point.month,
      value: formatCurrencyCompact(point.value),
      x,
      y: BASELINE_Y - height,
      height,
      centerX: x + BAR_WIDTH / 2,
      ariaLabel: `${point.month}: $${point.value.toLocaleString('en-US')}`,
    };
  });

  readonly lastIndex = this.bars.length - 1;

  readonly hoveredIndex = signal<number | null>(null);

  readonly tooltip = computed<Tooltip | null>(() => {
    const index = this.hoveredIndex();
    if (index === null) {
      return null;
    }
    const bar = this.bars[index];
    return {
      leftPercent: (bar.centerX / VIEW_WIDTH) * 100,
      topPercent: (bar.y / VIEW_HEIGHT) * 100,
      month: bar.month,
      value: bar.value,
    };
  });
}
