const myLibrary = [];

// the constructor
function Book(id, title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    } 

    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    // take params, create a book then store it in the array
    const book = new Book(crypto.randomUUID(), title, author, pages, read);
    myLibrary.push(book);
}

// loop through arr and display each book on page
function displayBooksOnPage(arr) {
    const bookContainer = document.querySelector(".book-container");
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    for (let i = 0; i < arr.length; i++) {
        bookContainer.appendChild(bookCard);
    }
}

addBookToLibrary("The Course of Love", "Alain de Botton", 240, true);
addBookToLibrary("A Short Stay in Hell", "Steven L. Peck", 104, false);

console.log(myLibrary);
displayBooksOnPage(myLibrary);