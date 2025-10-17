// Key untuk menyimpan di localStorage
const STORAGE_KEY = 'BOOKSHELF_APPS';
let books = [];

/**
 * Cek apakah browser mendukung localStorage
 */
function isStorageExist() {
  if (typeof Storage === 'undefined') {
    alert('Browser kamu tidak mendukung local storage');
    return false;
  }
  return true;
}

/**
 * Simpan data array buku ke localStorage
 */
function saveData() {
  if (isStorageExist()) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }
}

/**
 * Muat data buku dari localStorage ke variabel books
 */
function loadDataFromStorage() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  if (serializedData) {
    books = JSON.parse(serializedData);
  }
}

/**
 * Membuat ID unik menggunakan timestamp
 */
function generateId() {
  return +new Date();
}

/**
 * Membuat objek buku baru
 */
function createBookObject(id, title, author, year, isComplete) {
  return {
    id,
    title,
    author,
    year,
    isComplete,
  };
}

/**
 * Menambahkan buku baru ke rak
 */
function addBook(title, author, year, isComplete) {
  const id = generateId();
  const bookObject = createBookObject(id, title, author, year, isComplete);
  books.push(bookObject);

  saveData();
  renderBooks();
}

/**
 * Toggle status selesai / belum selesai
 */
function toggleBookStatus(bookId) {
  for (const book of books) {
    if (book.id === bookId) {
      book.isComplete = !book.isComplete;
      break;
    }
  }
  saveData();
  renderBooks();
}

/**
 * Menghapus buku berdasarkan ID
 */
function deleteBook(bookId) {
  books = books.filter(book => book.id !== bookId);
  saveData();
  renderBooks();
}

/**
 * Membuat elemen HTML buku
 */
function makeBookElement(book) {
  const bookElement = document.createElement('article');
  bookElement.classList.add('book_item');
  bookElement.innerHTML = `
    <h3>${book.title}</h3>
    <p>Penulis: ${book.author}</p>
    <p>Tahun: ${book.year}</p>
  `;

  const actionDiv = document.createElement('div');
  actionDiv.classList.add('action');

  const toggleButton = document.createElement('button');
  toggleButton.innerText = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  toggleButton.classList.add('green');
  toggleButton.addEventListener('click', () => toggleBookStatus(book.id));

  const deleteButton = document.createElement('button');
  deleteButton.innerText = 'Hapus buku';
  deleteButton.classList.add('red');
  deleteButton.addEventListener('click', () => deleteBook(book.id));

  actionDiv.append(toggleButton, deleteButton);
  bookElement.appendChild(actionDiv);

  return bookElement;
}

/**
 * Render semua buku ke dalam rak sesuai status
 */
function renderBooks() {
  const incompleteList = document.getElementById('incompleteBookshelfList');
  const completeList = document.getElementById('completeBookshelfList');

  incompleteList.innerHTML = '';
  completeList.innerHTML = '';

  for (const book of books) {
    const bookElement = makeBookElement(book);
    if (book.isComplete) {
      completeList.appendChild(bookElement);
    } else {
      incompleteList.appendChild(bookElement);
    }
  }
}

/**
 * Setup event listener form tambah buku
 */
document
  .getElementById('inputBook')
  .addEventListener('submit', function (event) {
    event.preventDefault();
    const title = document.getElementById('inputBookTitle').value;
    const author = document.getElementById('inputBookAuthor').value;
    const year = parseInt(document.getElementById('inputBookYear').value, 10);
    const isComplete = document.getElementById('inputBookIsComplete').checked;

    addBook(title, author, year, isComplete);

    // Reset form
    event.target.reset();
});

/**
 * Event ketika halaman selesai dimuat
 */
window.addEventListener('load', () => {
  loadDataFromStorage();
  renderBooks();
});
