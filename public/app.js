const API_BASE = '';

const modules = {
  inventarios: {
    title: 'Inventarios',
    endpoint: '/api/inventarios',
    collection: 'inventarios',
    key: 'inventario',
    columns: ['id', 'serial', 'descripcion', 'funcionario', 'estado_equipo', 'ubicacion', 'fecha_asignacion'],
    fields: [
      ['serial', 'text'],
      ['descripcion', 'text'],
      ['funcionario_id', 'number'],
      ['estado_equipo', 'text'],
      ['ubicacion', 'text'],
      ['fecha_asignacion', 'date']
    ]
  },
  usuarios: {
    title: 'Usuarios',
    endpoint: '/api/usuarios',
    collection: 'usuarios',
    key: 'usuario',
    columns: ['id', 'nombre', 'documento', 'email', 'rol', 'activo'],
    fields: [
      ['nombre', 'text'],
      ['documento', 'text'],
      ['email', 'email'],
      ['password', 'password'],
      ['rol', 'select:administrador,docente'],
      ['activo', 'checkbox']
    ]
  },
  funcionarios: {
    title: 'Funcionarios',
    endpoint: '/api/funcionarios',
    collection: 'funcionarios',
    key: 'funcionario',
    columns: ['id', 'nombres', 'apellidos', 'documento', 'email', 'cargo', 'dependencia', 'activo'],
    fields: [
      ['nombres', 'text'],
      ['apellidos', 'text'],
      ['documento', 'text'],
      ['email', 'email'],
      ['cargo', 'text'],
      ['dependencia', 'text'],
      ['activo', 'checkbox']
    ]
  },
  estados: {
    title: 'Estados de equipos',
    endpoint: '/api/estados-equipos',
    collection: 'estados',
    key: 'estado',
    columns: ['id', 'nombre', 'descripcion', 'activo'],
    fields: [
      ['nombre', 'text'],
      ['descripcion', 'textarea'],
      ['activo', 'checkbox']
    ]
  },
  marcas: {
    title: 'Marcas',
    endpoint: '/api/marcas',
    collection: 'marcas',
    key: 'marca',
    columns: ['id', 'nombre', 'descripcion', 'activo'],
    fields: [
      ['nombre', 'text'],
      ['descripcion', 'textarea'],
      ['activo', 'checkbox']
    ]
  },
  tipos: {
    title: 'Tipos de equipos',
    endpoint: '/api/tipos-equipos',
    collection: 'tipos',
    key: 'tipo',
    columns: ['id', 'nombre', 'descripcion', 'activo'],
    fields: [
      ['nombre', 'text'],
      ['descripcion', 'textarea'],
      ['activo', 'checkbox']
    ]
  }
};

let currentModule = 'inventarios';
let token = localStorage.getItem('jwtToken') || '';
let sessionUser = JSON.parse(localStorage.getItem('sessionUser') || 'null');
let selectedId = null;

const loginForm = document.getElementById('loginForm');
const entityForm = document.getElementById('entityForm');
const tableHead = document.getElementById('tableHead');
const tableBody = document.getElementById('tableBody');
const resultBox = document.getElementById('resultBox');
const moduleTitle = document.getElementById('moduleTitle');
const recordCount = document.getElementById('recordCount');

function headers() {
  const base = { 'Content-Type': 'application/json' };
  if (token) {
    base.Authorization = `Bearer ${token}`;
  }
  return base;
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...headers(),
      ...(options.headers || {})
    }
  });

  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw json;
  }
  return json;
}

function showResult(data) {
  resultBox.textContent = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
}

function updateSession() {
  const state = document.getElementById('sessionState');
  const user = document.getElementById('sessionUser');

  if (token && sessionUser) {
    state.textContent = `Sesion ${sessionUser.rol}`;
    state.className = 'status-pill status-on';
    user.textContent = `${sessionUser.nombre} - ${sessionUser.email}`;
    return;
  }

  state.textContent = 'Sin sesion';
  state.className = 'status-pill status-off';
  user.textContent = 'No autenticado';
}

function renderForm(record = {}) {
  const config = modules[currentModule];
  selectedId = record.id || null;
  document.getElementById('formTitle').textContent = selectedId ? `Editar #${selectedId}` : 'Crear registro';

  entityForm.innerHTML = '';

  config.fields.forEach(([name, type]) => {
    const label = document.createElement('label');
    label.textContent = name;

    let input;
    if (type === 'textarea') {
      input = document.createElement('textarea');
    } else if (type.startsWith('select:')) {
      input = document.createElement('select');
      type
        .replace('select:', '')
        .split(',')
        .forEach((optionValue) => {
          const option = document.createElement('option');
          option.value = optionValue;
          option.textContent = optionValue;
          input.appendChild(option);
        });
    } else {
      input = document.createElement('input');
      input.type = type;
    }

    input.name = name;

    if (type === 'checkbox') {
      input.checked = record[name] === undefined ? true : Boolean(record[name]);
    } else if (record[name] !== undefined && record[name] !== null) {
      input.value = record[name];
    }

    if (selectedId && name === 'password') {
      input.placeholder = 'Opcional en edicion';
    }

    label.appendChild(input);
    entityForm.appendChild(label);
  });

  const actions = document.createElement('div');
  actions.className = 'form-actions';
  actions.innerHTML = `
    <button type="submit">${selectedId ? 'Actualizar' : 'Crear'}</button>
    <button id="deleteButton" class="danger-button" type="button" ${selectedId ? '' : 'disabled'}>Eliminar</button>
  `;
  entityForm.appendChild(actions);

  document.getElementById('deleteButton').addEventListener('click', deleteSelected);
}

function getPayload() {
  const payload = {};
  const config = modules[currentModule];

  config.fields.forEach(([name, type]) => {
    const element = entityForm.elements[name];
    if (!element) {
      return;
    }

    if (type === 'checkbox') {
      payload[name] = element.checked;
      return;
    }

    if (element.value === '' && selectedId) {
      return;
    }

    payload[name] = type === 'number' ? Number(element.value) : element.value;
  });

  return payload;
}

function renderTable(rows) {
  const config = modules[currentModule];
  tableHead.innerHTML = '';
  tableBody.innerHTML = '';

  const headerRow = document.createElement('tr');
  [...config.columns, 'acciones'].forEach((column) => {
    const th = document.createElement('th');
    th.textContent = column;
    headerRow.appendChild(th);
  });
  tableHead.appendChild(headerRow);

  rows.forEach((row) => {
    const tr = document.createElement('tr');
    config.columns.forEach((column) => {
      const td = document.createElement('td');
      td.textContent = row[column] ?? '';
      tr.appendChild(td);
    });

    const actions = document.createElement('td');
    actions.className = 'row-actions';
    actions.innerHTML = '<button type="button" title="Editar">Editar</button>';
    actions.querySelector('button').addEventListener('click', () => renderForm(row));
    tr.appendChild(actions);
    tableBody.appendChild(tr);
  });

  recordCount.textContent = `${rows.length} items`;
}

async function loadModule() {
  const config = modules[currentModule];
  moduleTitle.textContent = config.title;
  renderForm();

  try {
    const data = await request(config.endpoint);
    const rows = data[config.collection] || [];
    renderTable(rows);
    showResult(data);
  } catch (error) {
    renderTable([]);
    showResult(error);
  }
}

async function saveRecord(event) {
  event.preventDefault();
  const config = modules[currentModule];
  const payload = getPayload();
  const endpoint = selectedId ? `${config.endpoint}/${selectedId}` : config.endpoint;
  const method = selectedId ? 'PUT' : 'POST';

  try {
    const data = await request(endpoint, {
      method,
      body: JSON.stringify(payload)
    });
    showResult(data);
    await loadModule();
  } catch (error) {
    showResult(error);
  }
}

async function deleteSelected() {
  if (!selectedId) {
    return;
  }

  const config = modules[currentModule];
  try {
    const data = await request(`${config.endpoint}/${selectedId}`, { method: 'DELETE' });
    showResult(data);
    await loadModule();
  } catch (error) {
    showResult(error);
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const data = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
      })
    });

    token = data.token;
    sessionUser = data.usuario;
    localStorage.setItem('jwtToken', token);
    localStorage.setItem('sessionUser', JSON.stringify(sessionUser));
    updateSession();
    showResult(data);
    await loadModule();
  } catch (error) {
    showResult(error);
  }
});

document.getElementById('logoutButton').addEventListener('click', () => {
  token = '';
  sessionUser = null;
  localStorage.removeItem('jwtToken');
  localStorage.removeItem('sessionUser');
  updateSession();
  renderTable([]);
  showResult('Sesion cerrada.');
});

document.getElementById('refreshButton').addEventListener('click', loadModule);
document.getElementById('clearFormButton').addEventListener('click', () => renderForm());
entityForm.addEventListener('submit', saveRecord);

document.querySelectorAll('.module-tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.module-tabs button.active').classList.remove('active');
    button.classList.add('active');
    currentModule = button.dataset.module;
    loadModule();
  });
});

updateSession();
renderForm();
if (token) {
  loadModule();
}
