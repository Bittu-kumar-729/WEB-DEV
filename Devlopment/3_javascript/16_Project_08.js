const body = document.querySelector('body');

body.addEventListener('click' , (e)=>{
    console.log(e.clientX , e.clientY);

    const circleElement = document.createElement('div');
    circleElement.classList.add('circle');

    const color = [
        "#FF5733", "#33FF57", "#3357FF", "#FF33A8", "#A833FF",
        "#33FFF3", "#F3FF33", "#FF8C33", "#33FF8C", "#8C33FF",
        "#FF3333", "#33FF33", "#3333FF", "#FF33FF", "#33FFFF",
        "#FFFF33", "#FF6F61", "#6B5B95", "#88B04B", "#F7CAC9",
        "#92A8D1", "#955251", "#B565A7", "#009B77", "#DD4124",
        "#45B8AC", "#EFC050", "#5B5EA6", "#9B2335", "#DFCFBE"
    ];
    circleElement.style.backgroundColor = color[Math.floor(Math.random()*color.length)];

    circleElement.style.top = `${e.clientY-25}px`;
    circleElement.style.left = `${e.clientX-25}px`;
    circleElement.textContent = 'HI';

    body.append(circleElement);


    setTimeout(() => {
        circleElement.remove();
    }, 5000);

})