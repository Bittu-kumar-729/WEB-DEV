

// 
function handleClick(){
    const element = document.getElementById("first");
    element.textContent = 'Strike is coming';
}


// best method:
const element = document.getElementById("first");
element.addEventListener('click',()=>{
    element.textContent="I am the best";
    element.style.backgroundColor="blue";
});


// operation on div(seperately):
const child1 = document.getElementById("child1");
child1.addEventListener('click',()=>{
    //align item center:
    child1.style.display = "flex";
    child1.style.justifyContent = "center";
    child1.style.alignItems = "center";
    child1.style.fontSize = "20px";
    child1.style.backgroundColor = "white";
    child1.textContent = "😂";
})



// use eventListener using loop:
const parent = document.getElementById("parent");  // first selecting the <div id="parent"> from our HTML.

for(let child of parent.children){
    child.addEventListener('click',()=>{      // ()=>{....} --- this is a arrow function(callback function)
        child.textContent = "😂";
    })
}