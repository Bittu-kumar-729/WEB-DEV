
const form = document.getElementById('QuizForm');
const answer = {
    q1 : "Sachin Tendulkar",
    q2 : "West Indies",
    q3 : "Sachin Tendulkar",
    q4 : "264",
    q5 : "Muttiah Muralitharan"
};


form.addEventListener('submit' , (e)=>{
    e.preventDefault();

    const data = new FormData(form);

   for(let [name ,value] of data.entries()){
    console.log(name,value);
   }

   let FinalScore = 0;

   for(let [name , value] of data.entries()){
    if(answer[name]==value.trim())
        FinalScore++;
   }

   document.getElementById("out").textContent = `your Score is : ${FinalScore} out of 5`

   form.reset();

});