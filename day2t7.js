// Creating a car object

let car = {
    Brand: "Toyota",
    Model: "Fortuner",
    Year: 2024,
    Color: "Black"
};


// 1. Object Destructuring - Extract properties

let { Brand, Model, Year, Color } = car;

console.log("Brand:", Brand);
console.log("Model:", Model);
console.log("Year:", Year);
console.log("Color:", Color);


// 2. Spread Operator - Create a copy

let newCar = { ...car };

console.log("Copied Object:", newCar);


// 3. Add a new property called price

newCar.price = 3500000;

console.log("Updated Copied Object:", newCar);