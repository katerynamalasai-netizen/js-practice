const car1 = {
    brand: "Toyota",
    model: "Tundra",
    year: 2020
};

const car2 = {
    brand: "Mini",
    model: "Cooper",
    owner: "John"
};

const car3 = { ...car1, ...car2 };

console.log(car3);