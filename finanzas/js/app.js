/* =============================================
   app.js — Controlador principal
   ============================================= */

const App = {

  /** Estado global de la aplicación */
  state: {
    transactions: [],
    goals:        [],
    currentTab:   'gastos',
    txType:       'income',
    gmoveType:    'in',
    gmoveGoalId:  null,
    imgData:      null
  },

  /** Carga datos desde localStorage al iniciar */
  init() {
    const saved = Storage.load();
    if (saved) {
      App.state.transactions = saved.transactions || [];
      App.state.goals        = saved.goals        || [];
    }

    App.initModalListeners();
    Render.all();
  },

  /** Guarda el estado actual en localStorage */
  persist() {
    Storage.save({
      transactions: App.state.transactions,
      goals:        App.state.goals
    });
  },

  /** Cambia la pestaña visible */
  showTab(tab) {
    App.state.currentTab = tab;

    document.querySelectorAll('.tab').forEach((el, i) => {
      el.classList.toggle('active',
        (i === 0 && tab === 'gastos') ||
        (i === 1 && tab === 'metas')
      );
    });

    document.getElementById('content-gastos').style.display = tab === 'gastos' ? 'block' : 'none';
    document.getElementById('content-metas').style.display  = tab === 'metas'  ? 'block' : 'none';

    // El FAB solo aparece en la pestaña de gastos
    document.getElementById('fab-btn').style.display = tab === 'gastos' ? 'flex' : 'none';

    Render.all();
  },

  /** Cierra cualquier modal al tocar el overlay */
  initModalListeners() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('open');
        }
      });
    });
  }

};

/* Exponer showTab globalmente para los onclick del HTML */
function showTab(tab) { App.showTab(tab); }

/* Iniciar la app cuando el DOM esté listo */
document.addEventListener('DOMContentLoaded', () => App.init());
