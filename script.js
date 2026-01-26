const myLibrary = [];

class Book {
  constructor(name, author, pages, read) {
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
  }
  changeReadStatus = function () {
    this.read = !this.read;
  };
}

function addBookToLibrary(name, author, pages, read) {
  myLibrary.push(new Book(name, author, pages, read));
}

//These books are here for testing purposes lol

addBookToLibrary("1984", "George Orwell", 456, false);
addBookToLibrary("Post Office", "Charles Bukowski", 216, true);
addBookToLibrary("A Mind for Numbers", "Barbara Oakley", 304, false);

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

  //Creating some more elements and adding it under the div (This will be fixed later lol)
  let read = document.createElement("p");
  read.textContent = bookItem.read;
  book.appendChild(read);

  let readButton = document.createElement("button");
  readButton.setAttribute("class", "read-button");
  readButton.setAttribute("onclick", "readBook(this)");
  readButton.textContent = "Change";
  book.appendChild(readButton);

  //Creating the button and adding necessary attributes and content
  let button = document.createElement("button");
  button.setAttribute("class", "delete");
  button.setAttribute("onclick", "removeBook(this)");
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

//Display the form
const addButton = document.querySelector(".add-book");
addButton.addEventListener("click", displayForm);
const dialog = document.getElementById("book-dialog");

function displayForm() {
  dialog.showModal();
}

//Close the form
const cancelButton = document.getElementById("cancel");
cancelButton.addEventListener("click", closeFrom);

function closeFrom() {
  dialog.close();
}

//Stuff to add the book
const formElement = document.querySelector("form");

formElement.addEventListener("submit", (e) => getFormData(e));
const authorInput = document.getElementById("book-author");
authorInput.addEventListener("input", () => {
  if (authorInput.value == null || authorInput.value == "") {
    authorInput.setCustomValidity("Author name cannot be left empty!");
    authorInput.reportValidity();
  } else {
    authorInput.setCustomValidity("");
    authorInput.reportValidity();
  }
});

function getFormData(e) {
  e.preventDefault();
  var formData = new FormData(formElement);

  var bookName = formData.get("book-name");
  var bookAuthor = formData.get("book-author");
  var bookPages = formData.get("book-pages");
  var bookRead = formData.get("book-read");

  if (bookRead == null) {
    bookRead = false;
  } else {
    bookRead = true;
  }

  if (bookAuthor == "" || bookAuthor == null) {
    authorInput.setCustomValidity("Author name cannot be left empty!");
    authorInput.reportValidity();
    return;
  }

  addBookToLibrary(bookName, bookAuthor, bookPages, bookRead);
  displayBook(myLibrary[myLibrary.length - 1]);
  formElement.reset();
  dialog.close();
}

function removeBook(element) {
  const idToRemove = element.parentNode.id;
  for (let i = 0; i < myLibrary.length; i++) {
    if (myLibrary[i].id === element.parentNode.id) {
      myLibrary.splice(i, 1);
      break;
    }
  }
  document.getElementById(idToRemove).remove();
}

function readBook(element) {
  const bookToChange = element.parentNode.id;
  for (let i = 0; i < myLibrary.length; i++) {
    if (myLibrary[i].id === element.parentNode.id) {
      myLibrary[i].changeReadStatus();
      element.previousSibling.textContent = myLibrary[i].read;
      break;
    }
  }
}
