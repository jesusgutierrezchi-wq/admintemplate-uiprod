import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type TrendDirection = 'up' | 'down' | 'neutral';

const TREND_ICON: Record<TrendDirection, string> = {
  up: 'trending_up',
  down: 'trending_down',
  neutral: 'trending_flat',
};

const TREND_CLASSES: Record<TrendDirection, string> = {
  up: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  down: 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400',
  neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
};

/** KPI tile: icon, big value, label, and an optional signed trend badge. */
@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly icon = input.required<string>();
  readonly trendValue = input<string | undefined>(undefined);
  readonly trendDirection = input<TrendDirection>('neutral');

  readonly trendIcon = computed(() => TREND_ICON[this.trendDirection()]);
  readonly trendClasses = computed(() => TREND_CLASSES[this.trendDirection()]);
}
