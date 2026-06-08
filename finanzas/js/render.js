/* =============================================
   render.js — Renderizado del DOM
   ============================================= */

const Render = {

  /** Renderiza todo */
  all() {
    Render.header();
    Render.transactions();
    Render.goals();
  },

  /** Actualiza el balance en el header */
  header() {
    const bal   = Transactions.balance();
    const el    = document.getElementById('header-balance');
    el.textContent = Format.currency(bal);
    el.className   = 'amount ' + (bal >= 0 ? 'pos' : 'neg');
  },

  /** Renderiza el listado de movimientos y los totales */
  transactions() {
    const recent  = Transactions.getLast30Days();
    const income  = recent.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = recent.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    document.getElementById('sum-income').textContent  = Format.currency(income);
    document.getElementById('sum-expense').textContent = Format.currency(expense);

    const list = document.getElementById('tx-list');

    if (recent.length === 0) {
      list.innerHTML = '<div class="empty-state">Sin movimientos en los últimos 30 días.<br>Toca ＋ para agregar.</div>';
      return;
    }

    const sorted = [...recent].sort((a, b) => b.ts - a.ts);

    list.innerHTML = sorted.map(t => `
      <div class="tx-item">
        <div class="tx-left">
          <div class="tx-reason">${Format.escHtml(t.reason)}</div>
          <div class="tx-meta">${Format.date(t.ts)} · ${t.type === 'income' ? 'Ingreso' : 'Gasto'}</div>
        </div>
        <div class="tx-right">
          <div class="tx-amount ${t.type}">
            ${t.type === 'income' ? '+' : '-'}${Format.currency(t.amount)}
          </div>
          <button class="tx-del" onclick="delTx('${t.id}')" aria-label="Eliminar">✕</button>
        </div>
      </div>
    `).join('');
  },

  /** Renderiza las tarjetas de metas */
  goals() {
    const list = document.getElementById('goals-list');

    if (App.state.goals.length === 0) {
      list.innerHTML = '<div class="empty-state">Sin metas aún.<br>Crea tu primera meta de ahorro.</div>';
      return;
    }

    list.innerHTML = App.state.goals.map(g => {
      const pct    = Math.min(100, ((g.current || 0) / g.target) * 100);
      const imgHtml = g.img
        ? `<img class="goal-img" src="${g.img}" alt="${Format.escHtml(g.name)}">`
        : `<div class="goal-img-placeholder">🎯</div>`;

      return `
        <div class="goal-card">
          ${imgHtml}
          <div class="goal-name">${Format.escHtml(g.name)}</div>
          <div class="goal-amounts">
            <div class="ga-current">${Format.currency(g.current || 0)}</div>
            <div class="ga-target">/ ${Format.currency(g.target)}</div>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${pct}%"></div>
          </div>
          <div class="goal-pct">${pct.toFixed(1)}% completado</div>
          <div class="goal-actions">
            <button class="btn-goal-in"  onclick="openGmoveModal('${g.id}', 'in')">+ Agregar</button>
            <button class="btn-goal-out" onclick="openGmoveModal('${g.id}', 'out')">− Retirar</button>
            <button class="btn-goal-del" onclick="delGoal('${g.id}')">🗑</button>
          </div>
        </div>
      `;
    }).join('');
  }

};
