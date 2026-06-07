const person = {
    firstName: "Rose",
    lastName: "Flower",
    age: 25
};

person.email = "rose@gmail.com";
delete person.age;

console.log(person);