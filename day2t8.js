// Creating a book object

let book = {
    Name: "You Only Live Once",
    Price: 800,
    Author: "Emily",
    PublishingDate: "2027/08/30"
};


// 1. Convert JavaScript object into JSON string

console.log("Converting Object into JSON String");

let json_book = JSON.stringify(book);

console.log(json_book);


// 2. Convert JSON string back into JavaScript object

console.log("Parsing JSON String into Object");

let obj_book = JSON.parse(json_book);

console.log(obj_book);


// 3. Verify whether parsed object contains original data

console.log("Checking Original and Parsed Data");

console.log(JSON.stringify(book) === JSON.stringify(obj_book));