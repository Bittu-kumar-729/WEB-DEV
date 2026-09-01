//object
// key value store

const user = {
    name : 'bittu',
    age : 20,
    amount : 4500,   
}
console.log(user);
console.log("user agr : " + user.age);
console.log(typeof user);

// Value insertion in object :
user.pho_no  = 6203974227;
console.log(user);

console.log("\n");

// Value uptating of object :
user.amount = 5000;
console.log("After upade : ");

console.log(user);

console.log("\n");


// deletion :
delete user.age;
console.log("After deletion : ");
console.log(user);

// Object keys store:
console.log(Object.keys(user));

//Object value store:
console.log(Object.values(user));

// Objet key and value;
console.log(Object.entries(user));



// Function inside Object:--- (Method);--------

// const user1 = {
//     name : 'rohit',
//     age: 20,
//     email_id : "bittukumar629929@gmail.com",
//     amount : 80000,
//     greeting :  function(){
//         console.log(`Strike is comming on 18 octover ${this.name}`);
//         return 20;
//     }
// }

// const va = user1.greeting();
// console.log(va);




const user1 = {
    name : 'rohit',
    age: 20,
    email_id : "bittukumar629929@gmail.com",
    amount : 80000,
    greeting :  function(){
        console.log(`Strike is comming on 18 octover ${this.name}`);
        return 20;
    }
}
const user2 = {
    name : 'bittu',
    age : 30,
    account : 5600,
    greeting : function(){
        console.log(`strike is comming on 18 octover ${this.name}`);
        return 20;
    }
}

const va = user1.greeting();
const va1 = user2.greeting();
console.log(va);
console.log(va1);

// Object destructuring :
const {name,age} = user1;
console.log(name,age);


// Nested Object :------------------

const user3 = {
    name : 'Bittu',
    age: 20,
    email_id : "bittukumar629929@gmail.com",
    amount : 80000,
    address : {
        city : "kolkata",
        state : "West-Bengal"
    }
}
console.log(user3.address);
console.log(user3.address.state);

//------------------------------Shallow copy:

// const user4 = user3;
// const user4 = {...user3}; // it create new user with user3 data: but not handle nested object data
// user4.name = "mohit";
// user4.address.city = "Haldia";
// console.log(user3.name);
// console.log(user4.name);
// console.log(user3.address);
// console.log(user4.address);  // here city name not updated bcz it is in nested object:


// --------------------------Deep copy:

const user4 = structuredClone(user3);
user4.address.city = "Haldia";
console.log(user3.address);
console.log(user4.address);  // now it print city - haldia


