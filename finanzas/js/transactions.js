/* =============================================
   transactions.js — Lógica de movimientos
   ============================================= */

const Transactions = {

  /** Abre el modal de nuevo movimiento */
  openModal() {
    App.state.txType = 'income';
    document.getElementById('tx-reason').value = '';
    document.getElementById('tx-amount').value = '';
    Transactions.setType('income');
    document.getElementById('tx-modal').classList.add('open');
    setTimeout(() => document.getElementById('tx-reason').focus(), 300);
  },

  /** Cierra el modal */
  closeModal() {
    document.getElementById('tx-modal').classList.remove('open');
  },

  /** Cambia el tipo (ingreso / gasto) en el toggle */
  setType(type) {
    App.state.txType = type;
    document.getElementById('btn-income').classList.toggle('active', type === 'income');
    document.getElementById('btn-expense').classList.toggle('active', type === 'expense');
  },

  /** Guarda un nuevo movimiento */
  save() {
    const reason = document.getElementById('tx-reason').value.trim();
    const amount = parseFloat(document.getElementById('tx-amount').value);

    if (!reason || isNaN(amount) || amount <= 0) {
      alert('Por favor ingresa una razón y un monto válido.');
      return;
    }

    App.state.transactions.push({
      id:     Format.uid(),
      type:   App.state.txType,
      reason,
      amount,
      ts:     Date.now()
    });

    App.persist();
    Transactions.closeModal();
    Render.all();
  },

  /** Elimina un movimiento por ID */
  delete(id) {
    if (!confirm('¿Eliminar este movimiento?')) return;
    App.state.transactions = App.state.transactions.filter(t => t.id !== id);
    App.persist();
    Render.all();
  },

  /** Calcula el balance total de todos los movimientos */
  balance() {
    return App.state.transactions.reduce((sum, t) => {
      return sum + (t.type === 'income' ? t.amount : -t.amount);
    }, 0);
  },

  /** Filtra los movimientos de los últimos 30 días */
  getLast30Days() {
    const cutoff = Format.daysAgo(30);
    return App.state.transactions.filter(t => t.ts >= cutoff);
  }

};

/* Exponer funciones globales para los onclick del HTML */
function openTxModal()        { Transactions.openModal(); }
function closeTxModal()       { Transactions.closeModal(); }
function setTxType(type)      { Transactions.setType(type); }
function saveTx()             { Transactions.save(); }
function delTx(id)            { Transactions.delete(id); }
