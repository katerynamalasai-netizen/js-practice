class Book {
    #title;
    #author;
    #year;

    constructor(title, author, year) {
        this.#title = title;
        this.#author = author;
        this.#year = year;
    }

    get title() {
        return this.#title;
    }

    set title(value) {
        if (typeof value !== "string" || value.trim() === "") {
            throw new Error("Title must be a non-empty string");
        }
        this.#title = value;
    }

    get author() {
        return this.#author;
    }

    set author(value) {
        if (typeof value !== "string" || value.trim() === "") {
            throw new Error("Author must be a non-empty string");
        }
        this.#author = value;
    }

    get year() {
        return this.#year;
    }

    set year(value) {
        if (typeof value !== "number" || value <= 0) {
            throw new Error("Year must be a positive number");
        }
        this.#year = value;
    }

    printInfo() {
        console.log(`Title: ${this.#title}, Author: ${this.#author}, Year: ${this.#year}`);
    }

    static getOldestBook(booksList) {
        if (booksList.length === 0) return null;
        return booksList.reduce((oldest, current) =>
            current.year < oldest.year ? current : oldest
        );
    }
}

export default Book;

const book1 = new Book("1984", "George Orwell", 1949);
const book2 = new Book("Brave New World", "Aldous Huxley", 1932);

book1.printInfo();
book2.printInfo();