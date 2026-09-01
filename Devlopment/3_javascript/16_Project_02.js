
const parent = document.getElementById('parent');

parent.addEventListener('click' , (e)=>{
    // console.log(e.target);
    const child = e.target;  // e-event object , 
                            // e.target = the exact element that was clicked
                            // “Store the element that was clicked into variable child”
    const body = document.querySelector('body');
    body.style.backgroundColor = child.id;
});