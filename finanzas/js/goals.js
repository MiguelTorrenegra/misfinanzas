/* =============================================
   goals.js — Lógica de metas de ahorro
   ============================================= */

const Goals = {

  /* --- Modal: Nueva meta --- */

  openModal() {
    document.getElementById('goal-name').value = '';
    document.getElementById('goal-target').value = '';
    document.getElementById('img-preview').style.display = 'none';
    App.state.imgData = null;
    document.getElementById('goal-modal').classList.add('open');
  },

  closeModal() {
    document.getElementById('goal-modal').classList.remove('open');
  },

  /** Maneja la selección de imagen y la convierte a base64 */
  handleImg(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      App.state.imgData = e.target.result;
      const preview = document.getElementById('img-preview');
      preview.src = App.state.imgData;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  },

  /** Guarda una nueva meta */
  save() {
    const name   = document.getElementById('goal-name').value.trim();
    const target = parseFloat(document.getElementById('goal-target').value);

    if (!name || isNaN(target) || target <= 0) {
      alert('Por favor ingresa un nombre y monto objetivo válido.');
      return;
    }

    App.state.goals.push({
      id:      Format.uid(),
      name,
      target,
      current: 0,
      img:     App.state.imgData || null,
      ts:      Date.now()
    });

    App.persist();
    Goals.closeModal();
    App.showTab('metas');
  },

  /** Elimina una meta por ID */
  delete(id) {
    if (!confirm('¿Eliminar esta meta?')) return;
    App.state.goals = App.state.goals.filter(g => g.id !== id);
    App.persist();
    Render.all();
  },

  /* --- Modal: Mover dinero en meta --- */

  openMoveModal(goalId, type) {
    App.state.gmoveGoalId = goalId;
    App.state.gmoveType   = type;

    const goal = App.state.goals.find(g => g.id === goalId);
    document.getElementById('goal-move-title').textContent = goal ? goal.name : 'Mover dinero';
    document.getElementById('gmove-amount').value = '';

    Goals.setMoveType(type);
    document.getElementById('goal-move-modal').classList.add('open');
    setTimeout(() => document.getElementById('gmove-amount').focus(), 300);
  },

  closeMoveModal() {
    document.getElementById('goal-move-modal').classList.remove('open');
  },

  setMoveType(type) {
    App.state.gmoveType = type;
    document.getElementById('btn-gmove-in').classList.toggle('active', type === 'in');
    document.getElementById('btn-gmove-out').classList.toggle('active', type === 'out');
  },

  /** Confirma el ingreso o retiro de dinero en una meta */
  saveMove() {
    const amount = parseFloat(document.getElementById('gmove-amount').value);
    if (isNaN(amount) || amount <= 0) {
      alert('Por favor ingresa un monto válido.');
      return;
    }

    const goal = App.state.goals.find(g => g.id === App.state.gmoveGoalId);
    if (!goal) return;

    if (App.state.gmoveType === 'in') {
      goal.current = (goal.current || 0) + amount;
    } else {
      goal.current = Math.max(0, (goal.current || 0) - amount);
    }

    App.persist();
    Goals.closeMoveModal();
    Render.all();
  }

};

/* Exponer funciones globales para los onclick del HTML */
function openGoalModal()              { Goals.openModal(); }
function closeGoalModal()             { Goals.closeModal(); }
function handleImg(e)                 { Goals.handleImg(e); }
function saveGoal()                   { Goals.save(); }
function delGoal(id)                  { Goals.delete(id); }
function openGmoveModal(id, type)     { Goals.openMoveModal(id, type); }
function closeGmoveModal()            { Goals.closeMoveModal(); }
function setGmoveType(type)           { Goals.setMoveType(type); }
function saveGmove()                  { Goals.saveMove(); }
