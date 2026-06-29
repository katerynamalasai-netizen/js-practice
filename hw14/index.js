const axios = require('axios');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

axios.interceptors.request.use((config) => {
    console.log(`➡️ REQUEST: ${config.method.toUpperCase()} ${config.url}`);
    return config;
});

axios.interceptors.response.use((response) => {
    console.log(`⬅️ RESPONSE: ${response.status} ${response.config.url}`);
    return response;
});

async function getAllPosts() {
    const response = await axios.get(`${BASE_URL}/posts`);
    console.log('status:', response.status);
    console.log('posts count:', response.data.length);
}

async function getPostById() {
    const response = await axios.get(`${BASE_URL}/posts/1`);
    console.log('status:', response.status);
    console.log('title:', response.data.title);
}

async function getComments() {
    const response = await axios.get(`${BASE_URL}/posts/1/comments`);
    console.log('status:', response.status);
    console.log('comments count:', response.data.length);
}

async function createPost() {
    const response = await axios.post(`${BASE_URL}/posts`, {
        title: 'Test post',
        body: 'Test body',
        userId: 1,
    });
    console.log('status:', response.status);
    console.log('new post id:', response.data.id);
}

async function createComment() {
    const response = await axios.post(`${BASE_URL}/comments`, {
        postId: 1,
        name: 'Test comment',
        email: 'test@test.com',
        body: 'Test comment body',
    });
    console.log('status:', response.status);
    console.log('new comment id:', response.data.id);
}

async function runAll() {
    await getAllPosts();
    await getPostById();
    await getComments();
    await createPost();
    await createComment();
}

runAll();