
// FOR EACH LOOP, FILTER , REDUCER , MAP , SET :



const arr = [10,20,30,40,50,60];

// printing number with index:
arr.forEach((number)=>{
    console.log( number );
})
// print num,arr,index
arr.forEach((number,index,arr)=>{
    console.log(index , number , arr);
})





const arr1 = [10,20,30,40,50,60];
let sum = 0;

arr1.forEach((number)=>{
    sum+=number;
})
console.log("sum of given array is : " + sum);



// FILTER :

const arr2 =[23,34,15,27,93,20,29,46];
// apply filter; true->select, false->not select
const arr3 = arr2.filter((number)=>number>28);
arr3.forEach((number)=>{
    console.log(number);
    
}) 

// another method:

console.log("\nanother method(making self function) :\n");

const arr4 = [21,32,34,15,27,93,20,29,46];
// const compare = (number)=>number>25;
arr4.filtering = function(compare){
    const ans =[];
    for(let num of this){  // here this refer to arr4 
        if(compare(num)){
            ans.push(num);
        }
    }
    return ans;
}
const newArr = arr4.filtering((num)=>num>24);
console.log(newArr);





// MAP:


console.log("\nMAPING in js :\n");

const arr5 = [1,2,3,4,5,6,7];
const newarr5 = arr5.map((num)=>num*2);
console.log(newarr5);




// REDUCE:

console.log("\nReduce in js :\n");

const arr6 = [10, 20, 30, 40];
const result = arr6.reduce((acc, curr) => {
  return acc + curr;
}, 0);

console.log(result);

// another Ex:
const arr7 = [1, 2, 3, 4];
const finalresult = arr7.reduce((acc, curr) => acc * curr, 1);
console.log(finalresult);





// Data Structure : SET 

console.log("\nset operation in JS:\n");
const arr9 = [12,83,23,34,19,42,34,45,28];
console.log(arr9);

const s1 = new Set(arr9);
s1.add(11);
console.log(s1);
s1.delete(12);
console.log(s1);
console.log(s1.size);

console.log(s1.has(20));
console.log(s1.has(28));





// Data structure : MAP 

console.log("\nMAPING in js :\n");

const m1 = new Map([
    ["Bittu",20],
    ["Rohit", 10],
    [[10,20,11],"Mohit"]
]);
console.log(m1);
