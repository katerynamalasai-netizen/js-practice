// function declaration
function calculateArea(width, height) {
    return width * height;
}
console.log(calculateArea(5, 10));

// function expression
const calculateAreaExpr = function (width, height) {
    return width * height;
};
console.log(calculateAreaExpr(5, 10));

// arrow function
const calculateAreaArrow = (width, height) => width * height;
console.log(calculateAreaArrow(5, 10));