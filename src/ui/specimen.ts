import { pair } from './dom';

/**
 * The specimen — one payment widget, rendered eighteen times.
 *
 * The markup is frozen: identical nodes, identical order, identical copy for
 * every style. Only the stage class changes, and every visual difference you
 * see in the catalogue is therefore attributable to CSS alone. The moment one
 * style gets its own markup, the comparison stops meaning anything.
 *
 * It is decorative — aria-hidden, and built from spans rather than buttons so
 * eighteen fake "Pay" controls never enter the tab order.
 */
export function specimen(): string {
  return `<div class="spec" aria-hidden="true">
      <div class="spec__card">
        <div class="spec__top">
          <span class="spec__chip"></span>
          <span class="spec__brand">Arxiv Pay</span>
        </div>
        <div class="spec__label">${pair('Joriy balans', 'Current balance')}</div>
        <div class="spec__amount">$4,820<i>.50</i></div>
        <div class="spec__meter"><span></span></div>
        <ul class="spec__rows">
          <li><span>Figma</span><b>−$45.00</b></li>
          <li><span>Anthropic</span><b>−$20.00</b></li>
        </ul>
        <div class="spec__cta">
          <span class="spec__btn spec__btn--1">${pair("To'lash", 'Pay')}</span>
          <span class="spec__btn spec__btn--2">•••</span>
        </div>
      </div>
    </div>`;
}
