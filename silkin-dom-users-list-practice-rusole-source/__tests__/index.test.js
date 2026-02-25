// index.js

let userIdCounter = 0;
let currentFilterMode = 'all';

const userNameInput = document.getElementById('user-name');
const addUserButton = document.getElementById('add-user');
const userList = document.getElementById('user-list');
const filterAllButton = document.getElementById('filter-all');
const filterSelectedButton = document.getElementById('filter-selected');

function generateUserId() {
  userIdCounter++;
  return `user_${Date.now()}_${userIdCounter}`;
}

function updateEmptyState() {
  if (userList.children.length === 0) {
    userList.classList.add('empty');
  } else {
    userList.classList.remove('empty');
  }
}

function createUserElement(id, name) {
  const li = document.createElement('li');
  li.className = 'user-item';
  li.dataset.id = id;
  
  const leftDiv = document.createElement('div');
  leftDiv.className = 'user-left';
  
  const nameSpan = document.createElement('span');
  nameSpan.className = 'user-name';
  nameSpan.textContent = name;
  
  leftDiv.appendChild(nameSpan);
  
  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'user-actions';
  
  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.className = 'btn-edit';
  editButton.textContent = 'Редактировать';
  
  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'btn-delete';
  deleteButton.textContent = 'Удалить';
  
  actionsDiv.appendChild(editButton);
  actionsDiv.appendChild(deleteButton);
  
  li.appendChild(leftDiv);
  li.appendChild(actionsDiv);
  
  li.addEventListener('click', (event) => {
    if (!event.target.closest('button')) {
      toggleSelect(id);
    }
  });
  
  editButton.addEventListener('click', (event) => {
    event.stopPropagation();
    startEditUser(id);
  });
  
  deleteButton.addEventListener('click', (event) => {
    event.stopPropagation();
    removeUser(id);
  });
  
  return li;
}

function startEditUser(id) {
  const userElement = document.querySelector(`[data-id="${id}"]`);
  if (!userElement) return;
  
  const nameSpan = userElement.querySelector('.user-name');
  const originalName = nameSpan.textContent;
  
  nameSpan.contentEditable = 'true';
  nameSpan.focus();
  
  const finishEdit = () => {
    nameSpan.contentEditable = 'false';
    const newName = nameSpan.textContent.trim();
    if (newName && newName !== originalName) {
      editUser(id, newName);
    } else {
      nameSpan.textContent = originalName;
    }
    nameSpan.removeEventListener('blur', finishEdit);
    nameSpan.removeEventListener('keydown', handleKeydown);
  };
  
  const cancelEdit = () => {
    nameSpan.contentEditable = 'false';
    nameSpan.textContent = originalName;
    nameSpan.removeEventListener('blur', finishEdit);
    nameSpan.removeEventListener('keydown', handleKeydown);
  };
  
  const handleKeydown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      finishEdit();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEdit();
    }
  };
  
  nameSpan.addEventListener('blur', finishEdit);
  nameSpan.addEventListener('keydown', handleKeydown);
}

function addUser(name) {
  if (!name.trim()) return;
  
  const id = generateUserId();
  const userElement = createUserElement(id, name);
  
  if (currentFilterMode === 'selected') {
    userElement.style.display = 'none';
  }
  
  userList.appendChild(userElement);
  updateEmptyState();
  applyFilter(currentFilterMode);
  userNameInput.value = '';
}

function removeUser(id) {
  const userElement = document.querySelector(`[data-id="${id}"]`);
  if (userElement) {
    userElement.remove();
    updateEmptyState();
  }
}

function editUser(id, newName) {
  if (!newName.trim()) return;
  
  const userElement = document.querySelector(`[data-id="${id}"]`);
  if (userElement) {
    const nameSpan = userElement.querySelector('.user-name');
    nameSpan.textContent = newName.trim();
  }
}

function toggleSelect(id) {
  const userElement = document.querySelector(`[data-id="${id}"]`);
  if (userElement) {
    userElement.classList.toggle('selected');
    applyFilter(currentFilterMode);
  }
}

function filterUsers(mode) {
  currentFilterMode = mode;
  
  if (mode === 'all') {
    Array.from(userList.children).forEach(user => {
      user.style.display = '';
    });
    filterAllButton.classList.add('active');
    filterSelectedButton.classList.remove('active');
  } else if (mode === 'selected') {
    Array.from(userList.children).forEach(user => {
      if (user.classList.contains('selected')) {
        user.style.display = '';
      } else {
        user.style.display = 'none';
      }
    });
    filterAllButton.classList.remove('active');
    filterSelectedButton.classList.add('active');
  }
}

function applyFilter(mode) {
  if (mode === 'selected') {
    Array.from(userList.children).forEach(user => {
      if (!user.classList.contains('selected')) {
        user.style.display = 'none';
      }
    });
  }
}

addUserButton.addEventListener('click', () => {
  addUser(userNameInput.value);
});

userNameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addUser(userNameInput.value);
  }
});

filterAllButton.addEventListener('click', () => {
  filterUsers('all');
});

filterSelectedButton.addEventListener('click', () => {
  filterUsers('selected');
});

updateEmptyState();
filterAllButton.classList.add('active');