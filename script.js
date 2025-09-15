const myLibrary = [];

function Book(name, author, pages) {
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(name, author, pages) {
  myLibrary.push(new Book(name, author, pages));
}

//These books are here for testing purposes lol

addBookToLibrary("1984", "George Orwell", 456);
addBookToLibrary("Post Office", "Charles Bukowski", 216);

function displayBook(bookItem) {
  const container = document.querySelector(".books-list");

  //Creating div element and setting attributes
  let book = document.createElement("div");
  book.setAttribute("class", "book");
  book.setAttribute("id", bookItem.id);

  //Creating name p and adding it under the div
  let name = document.createElement("p");
  name.textContent = bookItem.name;
  book.appendChild(name);

  //Creating author p and adding it under the div
  let author = document.createElement("p");
  author.textContent = bookItem.author;
  book.appendChild(author);

  //Creating pages p and adding it under the div
  let pages = document.createElement("p");
  pages.textContent = bookItem.pages;
  book.appendChild(pages);

  //Creating the button and adding necessary attributes and content
  let button = document.createElement("button");
  button.setAttribute("class", "delete");
  button.textContent = "Remove";
  book.appendChild(button);

  container.appendChild(book);
}

function displayBooks() {
  for (var i = 0; i < myLibrary.length; i++) {
    displayBook(myLibrary[i]);
  }
}

displayBooks();

const addButton = document.querySelector(".add-book");
addButton.addEventListener("click", displayForm);

function displayForm() {
  alert("Hello world");
}
