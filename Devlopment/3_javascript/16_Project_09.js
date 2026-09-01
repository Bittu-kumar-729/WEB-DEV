
const form = document.querySelector('form');
const allTask = document.querySelector('#allTask');
const input = document.querySelector('input');

form.addEventListener('submit', (e)=>{
    e.preventDefault();

    const text = input.value.trim();

    if(text === "")
        return;

    const parent = document.createElement('div'); // Create a container (parent) , new <div> element (not visible yet)
    parent.classList.add('task');

    const task = document.createElement('span');
    task.textContent = text;

    const doneButton = document.createElement('button');
    doneButton.textContent = "Done";

    const deleteButton = document.createElement('button');
    deleteButton.textContent = "Delete";

    parent.append(task, doneButton, deleteButton);  // Put these elements inside the parent div”
    allTask.append(parent);       // Add pareent into the main container (allTask):

 /* 
    layout of above code : -----------------------

    with the help of parent.append(task, doneButton, deleteButton); we create this :---

    <div id="allTask">

        <div class="task">
            <span>Task</span>       ← 1st child
            <button>Done</button>   ← 2nd child 
            <button>Delete</button> ← 3rd child
        </div>

    </div>


    Visual Layout (How it looks):-------

     -----------------------------------
    | Study JavaScript  [Done] [Delete] |
    -----------------------------------

    -----------------------------------
    | Buy Milk         [Done] [Delete] |
    -----------------------------------

 */



    // Done toggle (better UX)
    doneButton.addEventListener('click', ()=>{
        task.classList.toggle('completed');
    });

    // Delete
    deleteButton.addEventListener('click', ()=>{
        parent.remove();
    });

    form.reset();
});