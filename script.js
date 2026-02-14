// Elements
const noBtn = document.getElementById("no");
noBtn.addEventListener("mouseover",() => {
    const min=200;
    const max=200;

    const distance = Math.random()*(max-min)+min;
    const angle = Math.random()*Math.PI*2;

    const moveX=Math.cos(angle)*distance;
    const moveY=Math.sin(angle)*distance;

    noBtn.style.transition= "transform 0.3s ease";
    noBtn.style.transform= `translate( ${moveX}px, ${moveY}px)`


})