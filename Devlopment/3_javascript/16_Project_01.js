const quotes = [
    "Honesty is the best policy",
  "Practice makes a man perfect",
  "Time is money",
  "Never give up",
  "Success needs hard work",
  "Stay positive",
  "Dream big",
  "Work smart",
  "Be consistent",
  "Knowledge is power"
];

const button = document.querySelector('button'); // it means go to HTML page and find <button> element
const quote = document.querySelector('h1');       // it means go to HTML page and find <h1> element

button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*quotes.length);
    quote.textContent = quotes[index];
})

