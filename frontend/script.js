const API_URL = 'http://localhost:5001';

// data-page on the body tells this one JavaScript file which page is open.
const page = document.body.dataset.page;
const form = document.getElementById('item-form');
const tableBody = document.getElementById('table-body');
const message = document.getElementById('message');
const submitButton = document.getElementById('submit-button');
const cancelButton = document.getElementById('cancel-button');
const itemIdInput = document.getElementById('item-id');

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function clearMessage() {
  message.textContent = '';
  message.className = '';
}

function getNumberValue(id) {
  return Number(document.getElementById(id).value);
}

function resetForm() {
  form.reset();
  itemIdInput.value = '';
  cancelButton.style.display = 'none';
  submitButton.textContent = page === 'artists' ? 'Add Artist' : page === 'albums' ? 'Add Album' : 'Add Song';
  clearMessage();
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong.');
  }

  return data;
}

function artistFormData() {
  return {
    name: document.getElementById('name').value,
    genre: document.getElementById('genre').value,
    monthly_listeners: getNumberValue('monthly_listeners')
  };
}

function albumFormData() {
  return {
    name: document.getElementById('name').value,
    release_year: getNumberValue('release_year'),
    listens: getNumberValue('listens'),
    artist_id: getNumberValue('artist_id')
  };
}

function songFormData() {
  return {
    name: document.getElementById('name').value,
    release_year: getNumberValue('release_year'),
    album_id: getNumberValue('album_id')
  };
}

function getFormData() {
  if (page === 'artists') {
    return artistFormData();
  }

  if (page === 'albums') {
    return albumFormData();
  }

  return songFormData();
}

async function loadItems() {
  try {
    const items = await request(`/${page}`);

    if (page === 'artists') {
      renderArtists(items);
    } else if (page === 'albums') {
      renderAlbums(items);
    } else {
      renderSongs(items);
    }
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

function renderArtists(artists) {
  tableBody.innerHTML = '';

  artists.forEach((artist) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${artist.id}</td>
      <td>${artist.name}</td>
      <td>${artist.genre}</td>
      <td>${artist.monthly_listeners}</td>
      <td>
        <button onclick="editArtist(${artist.id}, '${escapeText(artist.name)}', '${escapeText(artist.genre)}', ${artist.monthly_listeners})">Edit</button>
        <button class="danger-button" onclick="deleteItem(${artist.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function renderAlbums(albums) {
  tableBody.innerHTML = '';

  albums.forEach((album) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${album.id}</td>
      <td>${album.name}</td>
      <td>${album.release_year}</td>
      <td>${album.listens}</td>
      <td>${album.artist_id}</td>
      <td>${album.artist_name || ''}</td>
      <td>
        <button onclick="editAlbum(${album.id}, '${escapeText(album.name)}', ${album.release_year}, ${album.listens}, ${album.artist_id})">Edit</button>
        <button class="danger-button" onclick="deleteItem(${album.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function renderSongs(songs) {
  tableBody.innerHTML = '';

  songs.forEach((song) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${song.id}</td>
      <td>${song.name}</td>
      <td>${song.release_year}</td>
      <td>${song.album_id}</td>
      <td>${song.album_name || ''}</td>
      <td>
        <button onclick="editSong(${song.id}, '${escapeText(song.name)}', ${song.release_year}, ${song.album_id})">Edit</button>
        <button class="danger-button" onclick="deleteItem(${song.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// This makes names safe to put inside onclick attributes.
function escapeText(text) {
  return String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function editArtist(id, name, genre, monthlyListeners) {
  itemIdInput.value = id;
  document.getElementById('name').value = name;
  document.getElementById('genre').value = genre;
  document.getElementById('monthly_listeners').value = monthlyListeners;
  submitButton.textContent = 'Update Artist';
  cancelButton.style.display = 'inline-block';
}

function editAlbum(id, name, releaseYear, listens, artistId) {
  itemIdInput.value = id;
  document.getElementById('name').value = name;
  document.getElementById('release_year').value = releaseYear;
  document.getElementById('listens').value = listens;
  document.getElementById('artist_id').value = artistId;
  submitButton.textContent = 'Update Album';
  cancelButton.style.display = 'inline-block';
}

function editSong(id, name, releaseYear, albumId) {
  itemIdInput.value = id;
  document.getElementById('name').value = name;
  document.getElementById('release_year').value = releaseYear;
  document.getElementById('album_id').value = albumId;
  submitButton.textContent = 'Update Song';
  cancelButton.style.display = 'inline-block';
}

async function saveItem(event) {
  event.preventDefault();

  const id = itemIdInput.value;
  const item = getFormData();
  const isEditing = id !== '';

  try {
    await request(isEditing ? `/${page}/${id}` : `/${page}`, {
      method: isEditing ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item)
    });

    resetForm();
    await loadItems();
    showMessage(isEditing ? 'Item updated successfully.' : 'Item created successfully.', 'success');
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

async function deleteItem(id) {
  const confirmed = confirm('Are you sure you want to delete this item?');

  if (!confirmed) {
    return;
  }

  try {
    await request(`/${page}/${id}`, {
      method: 'DELETE'
    });

    await loadItems();
    showMessage('Item deleted successfully.', 'success');
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

if (form) {
  form.addEventListener('submit', saveItem);
  cancelButton.addEventListener('click', resetForm);
  loadItems();
}
