const { getAllBooks, getBookByIsbn } = require('./controllers');

test('Get all books list', async () => {
    const response = await getAllBooks();
    console.log(response.data);
    expect(response.status).toEqual(200); //asserting if the response code is 200
});

test('Books list should not be empty', async () => {
    const response = await getAllBooks();
    expect(response.data.books.length).toBeGreaterThan(0);
});

test('First book should have isbn and title', async () => {
    const response = await getAllBooks();
    const firstBook = response.data.books[0];
    expect(firstBook.isbn).toBeDefined();
    expect(firstBook.title).toBeDefined();
});

test('Get book by isbn', async () => {
    const allBooks = await getAllBooks();
    const isbn = allBooks.data.books[0].isbn;
    const response = await getBookByIsbn(isbn);
    console.log(response.data);
    expect(response.status).toEqual(200); //asserting if the response code is 200
});

test('Get book by isbn - check isbn in response', async () => {
    const allBooks = await getAllBooks();
    const isbn = allBooks.data.books[0].isbn;
    const response = await getBookByIsbn(isbn);
    expect(response.data.isbn).toEqual(isbn);
});