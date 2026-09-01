// function creation:

function greeting(){
    console.log(`helloooooooo....  Bachhoooooooooo...! kay hal chal `);
}
greeting();
// sum of two number:
// argument pass inside function:
function AddNumber(num1,num2){
    sum = num1+num2;
    console.log(sum);
    
}
AddNumber(78 , 78);
AddNumber(48, 2);

// sum of two or more than two  number:
// here num3,num4,num5 use default vaiue 0 when input is not given:
function AddNumber(num1,num2,num3=0,num4=0,num5=0){
    sum = num1+num2+num3+num4+num5;
    console.log(sum);
}
AddNumber(2,3,4,5);
AddNumber(4,5,6);


// ------------------------------Rest operto:
// use when incoming parameter are not known,
function addNumber(...num) {
    console.log(num);
}
addNumber(2,3,4,5); //it create array
addNumber(4,5,6);

function addNumber(...num) {
    let sum = 0;
    for(let n of num){
        sum +=n;
    }
    console.log(sum);
}
addNumber(25,38,400,5);
addNumber(25,38,4,5);
addNumber(2515,38,1400,47);


// FUNCTION : eXPRESSION ----- (2nd method to deleare function):
const add = function (n1,n2) {
    return n1+n2;
}
console.log(add(2,2));


// -----------------Arrow Function:
const addition = (Num1,Num2)=>{
    return Num1+Num2;
}
console.log(addition(200,300));






// Call-Back Function ----------------------------------------------

// This is your callback function. It's the "phone number" you'll leave behind.
// It describes what to do once the pizza is ready.
function pickUpPizza() {
  console.log("Pizza is ready! Driving to the store to pick it up.");
}


function orderPizza(callback) {
  
  
  console.log("Placing the pizza order...");

    console.log("Pizza is cooked!");
  
    callback();

  
}

// --- Let's run the program ---
// We call orderPizza and give it our pickUpPizza function as the callback argument.
orderPizza(pickUpPizza);

// This line will run immediately, while the pizza is still "cooking".
console.log("I'm not waiting at the store. I'm at home, coding.");
