// Creating a mobile phone object

let mobile = {
    Brand: "Samsung",
    Model: "Galaxy S24",
    Price: 75000,
    RAM: "8GB",
    Storage: "256GB"
};


// 1. Object.keys() - Display all keys

console.log("Keys:", Object.keys(mobile));


// 2. Object.values() - Display all values

console.log("Values:", Object.values(mobile));


// 3. Object.entries() - Display key-value pairs

console.log("Entries:", Object.entries(mobile));


// 4. Object.assign() - Copy properties into another object

let newMobile = Object.assign({}, mobile);

console.log("Copied Object:", newMobile);


// 5. Object.freeze() - Prevent adding, deleting and modifying properties

Object.freeze(mobile);

mobile.Price = 80000;        // Attempt to modify
mobile.Color = "Black";      // Attempt to add
delete mobile.RAM;           // Attempt to delete

console.log("After Freeze:", mobile);


// 6. Object.seal() - Prevent adding and deleting properties

let phone = {
    Brand: "Apple",
    Model: "iPhone 16",
    Price: 80000,
    RAM: "8GB",
    Storage: "128GB"
};

Object.seal(phone);

phone.Price = 85000;         // Modification allowed
phone.Color = "Blue";        // Adding not allowed
delete phone.RAM;            // Deleting not allowed

console.log("After Seal:", phone);