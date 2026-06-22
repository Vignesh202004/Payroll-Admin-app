/* ============================================================
   APP LOGIC
   ============================================================ */

let state = {
  activeTable: 'dashboard',
  filterText: '',
  statusFilter: '',
  editingId: null
};

function navigateTo(table) {
  state.activeTable = table;
  state.filterText = '';
  state.statusFilter = '';
  renderSidebar(table);
  if (table === 'dashboard') {
    renderDashboard();
  } else {
    renderTablePage(table, '', '');
    bindTablePageEvents(table);
  }
}

function refreshCurrentPage() {
  if (state.activeTable === 'dashboard') {
    renderSidebar('dashboard');
    renderDashboard();
  } else {
    renderSidebar(state.activeTable);
    renderTablePage(state.activeTable, state.filterText, state.statusFilter);
    bindTablePageEvents(state.activeTable);
  }
}

function bindTablePageEvents(table) {
  const addBtn = document.getElementById('addRecordBtn');
  if (addBtn) addBtn.addEventListener('click', () => openForm(table, null));

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.filterText = e.target.value;
      renderTablePage(table, state.filterText, state.statusFilter);
      bindTablePageEvents(table);
      document.getElementById('searchInput').focus();
      document.getElementById('searchInput').setSelectionRange(state.filterText.length, state.filterText.length);
    });
  }

  const statusFilterEl = document.getElementById('statusFilter');
  if (statusFilterEl) {
    statusFilterEl.addEventListener('change', (e) => {
      state.statusFilter = e.target.value;
      renderTablePage(table, state.filterText, state.statusFilter);
      bindTablePageEvents(table);
    });
  }

  document.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => openForm(table, Number(btn.dataset.edit)));
  });
  document.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', () => confirmDelete(table, Number(btn.dataset.delete)));
  });
}

/* ---------- Modal form ---------- */

function buildFieldHtml(table, field, existingValue) {
  const val = existingValue !== undefined && existingValue !== null ? existingValue : '';
  const reqMark = field.required ? ' *' : '';

  if (field.type === 'fk') {
    const refSchema = SCHEMA[field.refTable];
    const labelKey = Object.keys(DB[field.refTable][0] || {}).find(k => k.includes('name')) || 'emp_name';
    const options = DB[field.refTable].map(r =>
      `<option value="${r[refSchema.pk]}" ${Number(val) === r[refSchema.pk] ? 'selected' : ''}>${escapeHtml(r[labelKey])} (#${r[refSchema.pk]})</option>`
    ).join('');
    return `<div class="field">
      <label for="f_${field.key}">${field.label}${reqMark}</label>
      <select id="f_${field.key}" data-key="${field.key}" data-type="fk">
        <option value="">Select ${field.label.toLowerCase()}</option>
        ${options}
      </select>
    </div>`;
  }

  if (field.type === 'select') {
    const options = field.options.map(o => `<option value="${o}" ${val === o ? 'selected' : ''}>${o}</option>`).join('');
    return `<div class="field">
      <label for="f_${field.key}">${field.label}${reqMark}</label>
      <select id="f_${field.key}" data-key="${field.key}" data-type="select">
        <option value="">Select...</option>
        ${options}
      </select>
    </div>`;
  }

  const inputType = field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : field.type === 'time' ? 'time' : field.type === 'email' ? 'email' : 'text';
  return `<div class="field">
    <label for="f_${field.key}">${field.label}${reqMark}</label>
    <input id="f_${field.key}" data-key="${field.key}" data-type="${field.type}" type="${inputType}" value="${escapeHtml(String(val))}" ${field.placeholder ? `placeholder="${field.placeholder}"` : ''}>
  </div>`;
}

function openForm(table, recordId) {
  const schema = SCHEMA[table];
  state.editingId = recordId;
  const existing = recordId !== null ? DB[table].find(r => r[schema.pk] === recordId) : null;

  document.getElementById('modalTitle').textContent = recordId !== null ? `Edit ${schema.label.toLowerCase()} record` : `Add ${schema.label.toLowerCase()} record`;

  let bodyHtml = '';
  if (recordId !== null) {
    bodyHtml += `<div class="field-hint" style="margin-bottom:14px;">Record ID: ${recordId} (read-only)</div>`;
  }
  schema.fields.forEach(field => {
    bodyHtml += buildFieldHtml(table, field, existing ? existing[field.key] : '');
  });

  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('modalSave').onclick = () => saveForm(table, recordId);
}

function closeForm() {
  document.getElementById('modalOverlay').classList.remove('open');
  state.editingId = null;
}

function saveForm(table, recordId) {
  const schema = SCHEMA[table];
  const inputs = document.querySelectorAll('#modalBody [data-key]');
  let record = {};
  let missingRequired = [];

  inputs.forEach(input => {
    const key = input.dataset.key;
    const type = input.dataset.type;
    let value = input.value;
    const fieldDef = schema.fields.find(f => f.key === key);

    if (fieldDef.required && (value === '' || value === null)) {
      missingRequired.push(fieldDef.label);
      input.style.borderColor = 'var(--danger)';
    } else {
      input.style.borderColor = '';
    }

    if (type === 'number' && value !== '') value = Number(value);
    if (type === 'fk' && value !== '') value = Number(value);
    if (value === '' && type !== 'text') value = type === 'number' || type === 'fk' ? null : '';

    record[key] = value;
  });

  if (missingRequired.length > 0) {
    showToast(`Please fill required fields: ${missingRequired.join(', ')}`, true);
    return;
  }

  if (recordId !== null) {
    const idx = DB[table].findIndex(r => r[schema.pk] === recordId);
    DB[table][idx] = {...DB[table][idx], ...record};
    showToast(`${schema.label} record updated`);
  } else {
    const newId = nextId(table);
    record[schema.pk] = newId;
    DB[table].push(record);
    showToast(`${schema.label} record added`);
  }

  closeForm();
  refreshCurrentPage();
}

/* ---------- Delete confirmation ---------- */

let pendingDelete = null;

function confirmDelete(table, recordId) {
  pendingDelete = {table, recordId};
  const schema = SCHEMA[table];
  document.getElementById('confirmTitle').textContent = `Delete this ${schema.label.toLowerCase()} record?`;
  document.getElementById('confirmMsg').textContent = `Record #${recordId} will be permanently removed. This cannot be undone.`;
  document.getElementById('confirmOverlay').classList.add('open');
}

function closeConfirm() {
  document.getElementById('confirmOverlay').classList.remove('open');
  pendingDelete = null;
}

function executeDelete() {
  if (!pendingDelete) return;
  const {table, recordId} = pendingDelete;
  const schema = SCHEMA[table];
  DB[table] = DB[table].filter(r => r[schema.pk] !== recordId);
  showToast(`${schema.label} record deleted`);
  closeConfirm();
  refreshCurrentPage();
}

/* ---------- Toast ---------- */

let toastTimer = null;
function showToast(msg, isError) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.background = isError ? 'var(--danger)' : 'var(--ink)';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ---------- Global event bindings ---------- */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modalClose').addEventListener('click', closeForm);
  document.getElementById('modalCancel').addEventListener('click', closeForm);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeForm();
  });

  document.getElementById('confirmCancel').addEventListener('click', closeConfirm);
  document.getElementById('confirmOk').addEventListener('click', executeDelete);
  document.getElementById('confirmOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'confirmOverlay') closeConfirm();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeForm();
      closeConfirm();
    }
  });

  document.getElementById('sidebar').addEventListener('click', (e) => {
    const navEl = e.target.closest('[data-nav]');
    if (navEl) navigateTo(navEl.dataset.nav);
  });

  navigateTo('dashboard');
});
