class TodoService {
    constructor(url = 'https://jsonplaceholder.typicode.com/todos/1') {
        this.url = url;
    }

    async getTodo() {
        const response = await fetch(this.url);
        return response.json();
    }
}

class UserService {
    constructor(url = 'https://jsonplaceholder.typicode.com/users/1') {
        this.url = url;
    }

    async getUser() {
        const response = await fetch(this.url);
        return response.json();
    }
}

const todoService = new TodoService();
const userService = new UserService();

(async () => {
    try {
        const [todo, user] = await Promise.all([
            todoService.getTodo(),
            userService.getUser(),
        ]);
        console.log('Promise.all:', todo, user);

        const raceResult = await Promise.race([
            todoService.getTodo(),
            userService.getUser(),
        ]);
        console.log('Promise.race:', raceResult);
    } catch (error) {
        console.error('Помилка:', error);
    }
})();