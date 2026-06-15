import Book from "./Book.js";
import EBook from "./EBook.js";

const book1 = new Book("1984", "George Orwell", 1949);
const book2 = new Book("Brave New World", "Aldous Huxley", 1932);
const ebook1 = new EBook("Dune", "Frank Herbert", 1965, "PDF");

const allBooks = [book1, book2, ebook1];

const oldestBook = Book.getOldestBook(allBooks);
console.log("Oldest book:");
oldestBook.printInfo();

const newEbook = EBook.createFromBook(book1, "EPUB");
console.log("New ebook created from book1:");
newEbook.printInfo();