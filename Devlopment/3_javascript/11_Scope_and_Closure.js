// Scope and Closure:

/*
Scope:
 three types:   1. GLobal  --> Accesable to everwhere
                2. Functional --> Accesable to only that function
                3. Block level --> Accesable onlt to that block

*/

// 1. global Scope:

let a = 10; //---global scope a,b
let b = 20; 
console.log(a);
console.log(b);
if(true){
    console.log(a);
    
}
function greet(){
    console.log(b);
    
}

// 2. functional scope

function demo() {
  let n1 = 20;
  console.log(n1); // works
}

demo();
//console.log(n1); // ❌ Error



// Block level scope

if (true) {
  let c = 30;
  console.log(c); // works
}

console.log(c); // ❌ Error