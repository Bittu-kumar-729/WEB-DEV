// event bubbling:

const grandparent = document.getElementById("grandparent");
grandparent.addEventListener('click',(e)=>{
    console.log(e);
    console.log("Wow! i am clicked");
});

const parent = document.getElementById("parent");
parent.addEventListener('click',()=>{
    console.log("Wow! i am clicked");
});

const child = document.getElementById("child");
child.addEventListener('click',()=>{
    console.log("Wow! i am clicked");
   // stopPropagation();
});