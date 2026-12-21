let myLibrary = [];
const dialog = document.querySelector("dialog");
const openModalBtn = document.querySelector("#open-modal-btn");
const closeModalBtn = document.querySelector("#close-modal-btn");

// open modal
openModalBtn.addEventListener("click", () => {
    dialog.showModal();
})

// close modal
closeModalBtn.addEventListener("click", () => {
    dialog.close();
})

// the constructor
function Book(id, title, author, pages, read_status) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    } 

    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read_status = read_status;
}

function addBookToLibrary(title, author, pages, read_status) {
    // take params, create a book then store it in the array
    const newBook = new Book(crypto.randomUUID(), title, author, pages, read_status);
    myLibrary.push(newBook);
}

// loop through arr and display each book on page
function displayBooksOnPage(books) {
    const bookShelf = document.querySelector(".book-shelf");
    const READ_STATUS_LABELS = {
        read: "already read",
        reading: "currently reading",
        not_read: "not read yet",
    };
    
    bookShelf.innerHTML = "";

    for (let i = 0; i < books.length; i++) {
        const book = books[i];
        const bookEl = document.createElement("div");
        bookEl.classList.add("book");

        const titleEl = document.createElement("h4");
        titleEl.textContent = book.title;

        const authorEl = document.createElement("p");
        authorEl.textContent = `by ${book.author}`;

        const pagesEl = document.createElement("p");
        pagesEl.textContent = `${book.pages} pages`;

        const readEl = document.createElement("p");
        readEl.textContent = READ_STATUS_LABELS[book.read_status];

        bookShelf.appendChild(bookEl);
        bookEl.appendChild(titleEl);
        bookEl.appendChild(authorEl);
        bookEl.appendChild(pagesEl);
        bookEl.appendChild(readEl);
    }
}

// save book and display on page
function handleBookFormSubmit() {
    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const book = Object.fromEntries(formData);
        console.log(book);

        addBookToLibrary(book.title, book.author, book.pages, book.read_status);
        displayBooksOnPage(myLibrary);
        console.log(myLibrary);

        dialog.close();
        form.reset();
    })
}

// TODO: add button on book's display to remove book from library

// TODO: add button on each book's display to change read status

handleBookFormSubmit();

// addBookToLibrary("The Course of Love", "Alain de Botton", 240, true);
// addBookToLibrary("A Short Stay in Hell", "Steven L. Peck", 104, false);