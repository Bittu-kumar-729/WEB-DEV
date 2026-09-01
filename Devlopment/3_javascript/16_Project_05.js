
const div = document.querySelector('#time');

setInterval(()=>{   
    let time = new Date();
    div.textContent = time.toLocaleTimeString();
},1000)



/*
setInterval() is a built-in JavaScript method that repeatedly
 executes a function at specified time intervals (in milliseconds).
 Runs every 1 second → shows live time
 */