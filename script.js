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

function displayBooks() {
  for (var i = 0; i < myLibrary.length; i++) {
    console.log(myLibrary[i].name);
  }
}

displayBooks();
