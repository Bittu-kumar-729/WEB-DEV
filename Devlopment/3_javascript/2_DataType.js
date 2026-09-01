
// Data Type

// primitive or non-primitive data type

// Primitive Data Type
// ---> number,string,boolean,undefined,null,bigint,symbol

// Non-Primitive Data Type
// ---> array,object,function



// Number
let a = 45;
let b = 45.79;
console.log(a);
console.log(b);

//string
let c= "Hey Bittu how are you";
let d = "All good";
console.log(c);
console.log(d);
console.log(typeof c);

// Boolean
let login=true;
let f = false;
console.log(login);
console.log(f);
console.log(typeof f);

//Undefined
let user;
let marks;
//cost subject;  --- we nned to assign value(subject) at a time we didnot keep it empty -- const subject=math; .
console.log(user , marks);
console.log(typeof user);

// Bigint
// it store a larger integer value.
let num = 6184611614645165181515n;
console.log(num);
console.log(typeof num);

// Null
// it represent the intensionaly absense of any object value
let data = null;
console.log(null);

//Symbol
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1);
console.log(id1==id2);



//----------------------
// NON-PRIMITIVE Array
let arr = [10,20,30,"bittu",true,3589.57]
console.log(arr);


// Object
let student = {
    name:"Bittu kumar",
    branch:"CSE-AIML",
    batch:1,
    id:44
}

// Function
let s =  function add(){
    console.log("hello");
}
s();