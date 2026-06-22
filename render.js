/* ============================================================
   RENDER LAYER
   ============================================================ */

function fkLabel(table, value) {
  const fieldDef = SCHEMA[table].fields.find(f => f.type === 'fk');
  return null;
}

function getRefDisplay(refTable, id) {
  if (id === null || id === undefined || id === '') return '—';
  const schema = SCHEMA[refTable];
  const row = DB[refTable].find(r => r[schema.pk] === Number(id));
  if (!row) return '—';
  const field = schema.fields.find(f => true);
  const labelKey = Object.keys(row).find(k => k.includes('name')) || Object.keys(row)[1];
  return row[labelKey];
}

function formatCell(table, field, value) {
  if (value === null || value === undefined || value === '') return '<span class="helper-text">—</span>';
  if (field.type === 'fk') {
    return escapeHtml(getRefDisplay(field.refTable, value));
  }
  if (field.key === 'payment_status') {
    const cls = value === 'Paid' ? 'badge-success' : 'badge-warn';
    return `<span class="badge ${cls}">${escapeHtml(value)}</span>`;
  }
  if (field.key === 'status' && table === 'Attendance') {
    const map = {Present:'badge-success', Absent:'badge-danger', Leave:'badge-warn', 'Half-Day':'badge-neutral'};
    return `<span class="badge ${map[value] || 'badge-neutral'}">${escapeHtml(value)}</span>`;
  }
  if (field.key === 'status' && table === 'Leaves') {
    const map = {Approved:'badge-success', Rejected:'badge-danger', Pending:'badge-warn'};
    return `<span class="badge ${map[value] || 'badge-neutral'}">${escapeHtml(value)}</span>`;
  }
  if (field.key === 'status' && table === 'Loans') {
    const cls = value === 'Active' ? 'badge-success' : 'badge-neutral';
    return `<span class="badge ${cls}">${escapeHtml(value)}</span>`;
  }
  if (field.type === 'number') {
    return Number(value).toLocaleString('en-IN');
  }
  return escapeHtml(String(value));
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderSidebar(activeTable) {
  const nav = document.getElementById('navlist');
  let html = `<div class="navitem ${activeTable === 'dashboard' ? 'active' : ''}" data-nav="dashboard"><i class="ti ti-layout-dashboard"></i> Dashboard</div>`;
  html += `<div class="navgroup-label">Tables</div>`;
  TABLE_ORDER.forEach(t => {
    const schema = SCHEMA[t];
    const active = t === activeTable ? 'active' : '';
    html += `<div class="navitem ${active}" data-nav="${t}">
      <i class="ti ${schema.icon}"></i> ${schema.label}
      <span class="count">${DB[t].length}</span>
    </div>`;
  });
  nav.innerHTML = html;
}

function renderStats() {
  const totalEmp = DB.Employees.length;
  const totalNet = DB.Payroll.reduce((s, p) => s + Number(p.net_salary || 0), 0);
  const pending = DB.Payroll.filter(p => p.payment_status === 'Pending').length;
  const activeLoans = DB.Loans.filter(l => l.status === 'Active').length;

  return `
  <div class="stats">
    <div class="stat">
      <div class="label">Total employees</div>
      <div class="value">${totalEmp}</div>
    </div>
    <div class="stat">
      <div class="label">Net payroll (June)</div>
      <div class="value accent">₹${totalNet.toLocaleString('en-IN')}</div>
    </div>
    <div class="stat">
      <div class="label">Pending payments</div>
      <div class="value ${pending > 0 ? 'warn' : ''}">${pending}</div>
    </div>
    <div class="stat">
      <div class="label">Active loans</div>
      <div class="value">${activeLoans}</div>
    </div>
  </div>`;
}

function renderDashboard() {
  document.getElementById('pageTitle').textContent = 'Dashboard';
  document.getElementById('pageDesc').textContent = 'Overview across all 15 tables';
  document.getElementById('topbarActions').innerHTML = '';

  let html = renderStats();
  html += `<div class="section-title">Tables</div>`;
  html += `<div class="stats" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));">`;
  TABLE_ORDER.forEach(t => {
    const schema = SCHEMA[t];
    html += `<div class="stat" style="cursor:pointer;" data-nav="${t}">
      <div class="label"><i class="ti ${schema.icon}"></i> ${schema.label}</div>
      <div class="value">${DB[t].length}</div>
      <div class="helper-text" style="margin-top:2px;">${schema.desc}</div>
    </div>`;
  });
  html += `</div>`;
  document.getElementById('content').innerHTML = html;

  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.nav));
  });
}

function renderTablePage(table, filterText, statusFilter) {
  const schema = SCHEMA[table];
  document.getElementById('pageTitle').textContent = schema.label;
  document.getElementById('pageDesc').textContent = schema.desc;
  document.getElementById('topbarActions').innerHTML = `
    <button class="btn btn-primary" id="addRecordBtn"><i class="ti ti-plus"></i> Add record</button>
  `;

  let rows = DB[table];

  if (filterText) {
    const ft = filterText.toLowerCase();
    rows = rows.filter(r => Object.values(r).some(v => String(v ?? '').toLowerCase().includes(ft)));
  }

  const statusField = schema.fields.find(f => f.key === 'status' || f.key === 'payment_status');
  if (statusFilter && statusField) {
    rows = rows.filter(r => r[statusField.key] === statusFilter);
  }

  let toolbarHtml = `<div class="toolbar">
    <input type="text" id="searchInput" placeholder="Search ${schema.label.toLowerCase()}..." value="${filterText ? escapeHtml(filterText) : ''}">`;

  if (statusField) {
    toolbarHtml += `<select id="statusFilter">
      <option value="">All statuses</option>
      ${statusField.options.map(o => `<option value="${o}" ${statusFilter === o ? 'selected' : ''}>${o}</option>`).join('')}
    </select>`;
  }
  toolbarHtml += `<div class="spacer"></div><span class="helper-text">${rows.length} of ${DB[table].length} records</span></div>`;

  let tableHtml = `<div class="table-wrap"><table><thead><tr>`;
  schema.columns.forEach(colKey => {
    const field = schema.fields.find(f => f.key === colKey) || {label: colKey === schema.pk ? 'ID' : colKey, type:'text'};
    tableHtml += `<th>${escapeHtml(field.label)}</th>`;
  });
  tableHtml += `<th></th></tr></thead><tbody>`;

  if (rows.length === 0) {
    tableHtml += `<tr class="empty-row"><td colspan="${schema.columns.length + 1}">No records found. Try clearing filters or add a new record.</td></tr>`;
  } else {
    rows.forEach(row => {
      tableHtml += `<tr>`;
      schema.columns.forEach(colKey => {
        if (colKey === schema.pk) {
          tableHtml += `<td class="num">${row[colKey]}</td>`;
        } else {
          const field = schema.fields.find(f => f.key === colKey);
          const numClass = field && field.type === 'number' ? ' class="num"' : '';
          tableHtml += `<td${numClass}>${formatCell(table, field || {type:'text'}, row[colKey])}</td>`;
        }
      });
      tableHtml += `<td class="actions-cell"><div class="row-actions">
        <button class="btn btn-icon btn-sm" data-edit="${row[schema.pk]}" aria-label="Edit"><i class="ti ti-edit"></i></button>
        <button class="btn btn-icon btn-sm btn-danger" data-delete="${row[schema.pk]}" aria-label="Delete"><i class="ti ti-trash"></i></button>
      </div></td>`;
      tableHtml += `</tr>`;
    });
  }
  tableHtml += `</tbody></table></div>`;

  document.getElementById('content').innerHTML = toolbarHtml + tableHtml;
}
