//Array:

let marks = [45,67,56,37,89,90];
console.log(marks);
console.log("length of Array : " + marks.length);

// let data = [`bittu`,'roll-34','class-IX' ];
// console.log(data);
// console.log(typeof data);


// updating array value:
let Array = ['bittu',23,34,34.5,'e'];
console.log(Array);
Array[0] = 100;
console.log("After updating array become: ");
console.log(Array);

// Add new element in Array:

//push:--add element at last
Array.push("Golu");
console.log("After adding Array is : ");
console.log(Array);

// pop:-- remove last element
Array.pop();
console.log(Array);


// add and delete element at first:

Array.unshift(20); // add at first
Array.unshift('faaaa');
console.log("After adding at start Array is : ");
console.log(Array);

Array.shift();
console.log("After deleting at start Array is : ");
console.log(Array);

