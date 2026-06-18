function getTodo() {
    return fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then((response) => response.json());
}

function getUser() {
    return fetch('https://jsonplaceholder.typicode.com/users/1')
        .then((response) => response.json());
}

getTodo()
    .then((todo) => console.log('Todo:', todo))
    .catch((error) => console.error('Помилка отримання todo:', error));

getUser()
    .then((user) => console.log('User:', user))
    .catch((error) => console.error('Помилка отримання user:', error));

const allPromise = Promise.all([getTodo(), getUser()]);
const racePromise = Promise.race([getTodo(), getUser()]);

allPromise
    .then(([todo, user]) => console.log('Promise.all:', todo, user))
    .catch((error) => console.error('Promise.all помилка:', error));

racePromise
    .then((result) => console.log('Promise.race:', result))
    .catch((error) => console.error('Promise.race помилка:', error));