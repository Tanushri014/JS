let arr = [1,2,3,4,5,6,7,8,9,10];

// 1. slice() - Extracts a portion without modifying original array
let new_portion = arr.slice(1, 5);
console.log("Slice:", new_portion);

// 2. splice() - Removes elements from the original array
let removed_ele = arr.splice(1, 5);
console.log("Splice Removed Elements:", removed_ele);
console.log("Original Array After Splice:", arr);

// 3. concat() - Combines two arrays
let new_arr = arr.concat([3,4,5]);
console.log("Concatenated Array:", new_arr);

// 4. join() - Converts array into a string
console.log("Join:", arr.join("-"));

// 5. reverse() - Reverses the original array
console.log("Reverse:", arr.reverse());

// 6. sort() - Sorts the array
console.log("Sort:", arr.sort());