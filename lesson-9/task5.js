const users = [
    { name: "Forget-me-not", email: "forgetmenot@gmail.com", age: 25 },
    { name: "Peony", email: "peony@gmail.com", age: 30 },
    { name: "Rose", email: "rose@gmail.com", age: 22 }
];

for (const { name, email, age } of users) {
    console.log(name, email, age);
}