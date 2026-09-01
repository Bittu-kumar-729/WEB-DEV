

setInterval(()=>{


const result = document.getElementById('result');
const currrentTime = Date.now();
const examTime = new Date(2026,6,1).getTime();
let timer = examTime-currrentTime;

//millisecod:
const day = Math.floor((timer/(1000*60*60*24)));
timer%=1000*60*60*24;
const hour = Math.floor((timer/(1000*60*60)));
timer%=1000*60*60;
const minute = Math.floor((timer/(1000*60)));
timer%=1000*60;
const second = Math.floor((timer/(1000)));
timer%=1000;

result.textContent = `Day : ${day} , Hour : ${hour} , Minutes :${minute} , Second : ${second}`;

},1000)