const newElement = document.createElement("h2");
newElement.textContent = "Strike is comming soon";
newElement.id="second";

//select element :
const element = document.getElementById("first");
element.after(newElement);

const newElement2 = document.createElement("h3");
newElement2.textContent = "Diwali is comming soon";
newElement2.id = "third";

/*
-------not prefered:

newElement2.className = "diwali";
newElement2.className = "holi";
*/


// good way :
newElement2.classList.add("diwali");
newElement2.classList.add("holi");
//newElement2.classList.remove("diwali");

newElement2.style.backgroundColor ="blue";
newElement2.style.fontSize = "30px";


element.before(newElement2);
console.log(newElement2);


// element creation:

/*
document.createElement("li") :----- Creates a new HTML element: <li></li>
                                    It exists in memory, not yet visible on the page
list.textContent = "Milk" :-------- Adds text inside that <li> Now it becomes:  <li>Milk</li>
*/

/*-------------------  Method of adding element one by one: ----------------

const list1 = document.createElement("li");
list1.textContent = "Milk"
const list2 = document.createElement("li");
list2.textContent = "Butter"
const list3 = document.createElement("li");
list3.textContent = "Cake"


const unorderElement= document.getElementById("listing");

unorderElement.append(list1);
unorderElement.append(list2);    // append add element at last.
unorderElement.prepend(list3);   // prepend add element at first.

*/

// ------------------------  Method of adding element using loop:------------------------
const arr = ["Milk","Halwa","Panner","Mitha","Rosegula"];
const unorderElement = document.getElementById("listing");
const fragment = document.createDocumentFragment();

for(let food of arr){
    const list = document.createElement("li");
    list.textContent= food;
    fragment.append(list);
}
unorderElement.append(fragment);



//  deletetion of element:
/*
const s1 = document.getElementById("listing");
s1.remove();
*/


