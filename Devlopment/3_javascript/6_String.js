
// String
// Method to print sting:-----
// const str1 = "Bittu";

// const str2 = 'Bittu kumar';

// const day =18;
// const str3 = `My dob is on ${day} April`
;  //  it can use multiple line

// console.log(str1);
// console.log(str2);
// console.log(str3);

const str1 = `hello World `
console.log(str1.length);

// COVERT IN UPPER CASE
console.log(str1.toUpperCase());

//CONVERT IN LOWER CASE;
console.log(str1.toLocaleLowerCase());

// finding substring;
console.log(str1.indexOf('llo'));
console.log(str1.indexOf('rl'));

//slice:
console.log(str1.slice(2,5));
console.log(str1.slice(2,8));
console.log(str1.slice(-6));

// substring:--(cannot use negative index in substring)
console.log(str1.substring(0,5));

// replace:
console.log(str1.replace("World",'bittu'));
console.log(str1.replace("ld",'ol'));

//triming space:
const user = "  Bittu  ";
console.log( "without trim  it print : " + user);
console.log("With trim (remove extra space) it print : " + user.trim());

// spliting a string into an array :
const names = "bittu golu ramesh pravin chiku ";
console.log(names.split(" "));

const names1 = "bittu-golu-ramesh-pravin-chiku ";
console.log(names1.split("-"));