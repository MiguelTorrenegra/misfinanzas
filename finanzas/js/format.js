/* =============================================
   format.js — Helpers de formato
   ============================================= */

const Format = {

  /** Formatea un número como moneda sin signo: $1.200.000 */
  currency(n) {
    return '$' + Math.abs(n).toLocaleString('es-CO', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  },

  /** Formatea una fecha timestamp a "15 jun" */
  date(ts) {
    return new Date(ts).toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'short'
    });
  },

  /** Escapa HTML para evitar XSS al insertar strings en el DOM */
  escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  /** Genera un ID único */
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  },

  /** Timestamp de hace N días */
  daysAgo(n) {
    return Date.now() - n * 24 * 60 * 60 * 1000;
  }

};
