const axios = require('axios');

const BASE_URL = 'https://demoqa.com/BookStore/v1';

async function getAllBooks() {
    const response = await axios.get(`${BASE_URL}/Books`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
    return response;
}

async function getBookByIsbn(isbn) {
    const response = await axios.get(`${BASE_URL}/Book`, {
        headers: {
            'Content-Type': 'application/json',
        },
        params: { ISBN: isbn }
    });
    return response;
}

module.exports = { getAllBooks, getBookByIsbn };