const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();  // It stops the browser's default action (cancel reload),and we see output properly
    const Boy = document.getElementById("Boy");
    const girl = document.getElementById("Girl");

    const l1 = Boy.value.length;
    const l2 = girl.value.length;

    const result = Math.pow(l1+l2 , 3)%101;

    document.querySelector('h2').textContent = `result :${result} %`;
    form.reset();
})
