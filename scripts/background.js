const background = document.querySelector(".background-effects");

for(let i=0;i<70;i++){

    const particle=document.createElement("span");

    particle.classList.add("particle");

    particle.style.left=Math.random()*100+"%";

    particle.style.animationDuration=(12+Math.random()*18)+"s";

    particle.style.animationDelay=Math.random()*10+"s";

    particle.style.opacity=Math.random();

    particle.style.transform=`scale(${0.5+Math.random()*1.5})`;

    background.appendChild(particle);

}