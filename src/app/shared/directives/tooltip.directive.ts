import { Directive } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';

/**
 * Thin rename of `MatTooltip` so templates depend on our own `appTooltip`
 * API instead of importing Material directly everywhere.
 * Usage: `<button appTooltip="Save changes" position="above">`
 */
@Directive({
  selector: '[appTooltip]',
  standalone: true,
  hostDirectives: [
    {
      directive: MatTooltip,
      inputs: [
        'matTooltip: appTooltip',
        'matTooltipPosition: position',
        'matTooltipShowDelay: showDelay',
      ],
    },
  ],
})
export class TooltipDirective {}
