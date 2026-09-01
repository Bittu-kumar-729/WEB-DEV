
let arr = [10,20,30,40];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

console.log();



// for(let num of arr){
//     console.log(num);
// }


/*
object (non-primitive): Copy by referance hote hai:
primitive data : copy by value hote hai:
*/

let arr1 = [10,30,50,70,90];
let arr2 = arr1;
arr2.push(100);  // change occur in both array:
console.log(arr2);
console.log(arr1);

console.log();

console.log(arr1.slice(1,3));  // return the element from index 1 to 2(3-1):
console.log(arr1.slice(1,5));
console.log(arr1.splice(1,3));  // it print from index 1 and print 3 element:

console.log();


const names = [10 , 'rohit' , 'golu' , 'bittu' , 'aditya'];
console.log(names.toString());
console.log(names.join("-"));
console.log(names.lastIndexOf("Bob")); // return -1 if not present


names.sort();
console.log(names)
names.reverse();
console.log(names);


console.log();


// it sort using askey value:
const a = ["101","90","80","32","91"];
console.log(a);

// actual sort are here:
const a1 = ["101","90","80","32","91"];
a1.sort((a,b)=>a-b); // a type of function:
console.log(a1);
