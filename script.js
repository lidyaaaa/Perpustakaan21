// DOM Elements
const addBookBtn = document.getElementById('addBookBtn');
const bookModal = document.getElementById('bookModal');
const closeModal = document.querySelector('.close');
const cancelBtn = document.getElementById('cancelBtn');
const bookForm = document.getElementById('bookForm');
const modalTitle = document.getElementById('modalTitle');
const bookTable = document.getElementById('bookTable');
const searchInput = document.getElementById('searchInput');

// Data buku (dummy data)
let books = [
  { id: 'BK001', title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', category: 'Fiksi Sejarah', status: 'Tersedia' },
  { id: 'BK002', title: 'Laskar Pelangi', author: 'Andrea Hirata', category: 'Fiksi', status: 'Dipinjam' },
  { id: 'BK003', title: 'Filosofi Teras', author: 'Henry Manampiring', category: 'Filsafat', status: 'Tersedia' },
  { id: 'BK004', title: 'Pulang', author: 'Tere Liye', category: 'Fiksi', status: 'Tersedia' },
  { id: 'BK005', title: 'Laut Bercerita', author: 'Leila S. Chudori', category: 'Fiksi Sejarah', status: 'Dipinjam' }
];

// Event Listeners
addBookBtn.addEventListener('click', openAddModal);
closeModal.addEventListener('click', closeModalFunc);
cancelBtn.addEventListener('click', closeModalFunc);
bookForm.addEventListener('submit', saveBookData);

// Event delegation untuk edit & delete
bookTable.addEventListener('click', function (e) {
  if (e.target.closest('.delete-btn')) {
    deleteBook(e);
  } else if (e.target.closest('.edit-btn')) {
    editBook(e);
  }
});

// Render buku
function renderBooks(filter = '') {
  bookTable.innerHTML = '';
  books
    .filter(book =>
      book.title.toLowerCase().includes(filter.toLowerCase()) ||
      book.author.toLowerCase().includes(filter.toLowerCase()) ||
      book.id.toLowerCase().includes(filter.toLowerCase()) ||
      book.category.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach(book => {
      const row = document.createElement('tr');
      row.setAttribute('data-id', book.id);
      row.innerHTML = `
        <td>${book.id}</td>
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.category}</td>
        <td><span class="status ${book.status === 'Tersedia' ? 'available' : 'borrowed'}">${book.status}</span></td>
        <td class="action-buttons">
          <button class="action-btn edit-btn"><i class="fas fa-edit"></i></button>
          <button class="action-btn delete-btn"><i class="fas fa-trash"></i></button>
        </td>
      `;
      bookTable.appendChild(row);
    });

  updateDashboard(); // ✅ panggil sekali di luar loop
}

// Cari buku
searchInput.addEventListener('input', () => {
  renderBooks(searchInput.value);
});

// Modal Tambah
function openAddModal() {
  modalTitle.textContent = 'Tambah Buku Baru';
  bookForm.reset();
  document.getElementById('bookId').disabled = false;
  bookModal.style.display = 'flex';

  // generate ID otomatis
  const nextId = 'BK' + String(books.length + 1).padStart(3, '0');
  document.getElementById('bookId').value = nextId;
}

// Tutup Modal
function closeModalFunc() {
  bookModal.style.display = 'none';
}

// Simpan Buku
function saveBookData(e) {
  e.preventDefault();

  const bookId = document.getElementById('bookId').value;
  const bookTitle = document.getElementById('bookTitle').value;
  const bookAuthor = document.getElementById('bookAuthor').value;
  const bookCategory = document.getElementById('bookCategory').value;
  const bookStatus = document.getElementById('bookStatus').value;

  const existingIndex = books.findIndex(book => book.id === bookId);

  if (existingIndex !== -1) {
    books[existingIndex] = { id: bookId, title: bookTitle, author: bookAuthor, category: bookCategory, status: bookStatus };
    showNotification('Buku berhasil diperbarui!', 'success');
  } else {
    books.push({ id: bookId, title: bookTitle, author: bookAuthor, category: bookCategory, status: bookStatus });
    showNotification('Buku berhasil ditambahkan!', 'success');
  }

  renderBooks(searchInput.value);
  closeModalFunc();
}

// Edit
function editBook(e) {
  const row = e.target.closest('tr');
  const bookId = row.getAttribute('data-id');
  const book = books.find(b => b.id === bookId);

  if (book) {
    document.getElementById('bookId').value = book.id;
    document.getElementById('bookId').disabled = true;
    document.getElementById('bookTitle').value = book.title;
    document.getElementById('bookAuthor').value = book.author;
    document.getElementById('bookCategory').value = book.category;
    document.getElementById('bookStatus').value = book.status;

    modalTitle.textContent = 'Edit Buku';
    bookModal.style.display = 'flex';
  }
}

// Update Dashboard
function updateDashboard() {
  document.getElementById('totalBuku').textContent = books.length;
}

// Hapus
function deleteBook(e) {
  const row = e.target.closest('tr');
  const bookId = row.getAttribute('data-id');

  if (confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
    books = books.filter(book => book.id !== bookId);
    renderBooks(searchInput.value);
    showNotification('Buku berhasil dihapus!', 'success');
  }
}

// Notifikasi
function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.position = 'fixed';
  notification.style.top = '20px';
  notification.style.right = '20px';
  notification.style.padding = '15px 20px';
  notification.style.borderRadius = '5px';
  notification.style.color = 'white';
  notification.style.zIndex = '1000';
  notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  notification.style.background = type === 'success' ? '#2ecc71' : '#e74c3c';

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.5s';
    setTimeout(() => notification.remove(), 500);
  }, 3000);
}

// Klik luar modal = tutup
window.addEventListener('click', function (e) {
  if (e.target === bookModal) {
    closeModalFunc();
  }
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => renderBooks());
