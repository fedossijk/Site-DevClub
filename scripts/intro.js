const intro = document.querySelector("#intro");
const text = document.querySelector("#introText");

const words = [

    "CURIOSIDADE",

    "EVOLUÇÃO",

    "DESAFIOS",

    "CARREIRA"

];

window.addEventListener("scroll",()=>{

    const rect = intro.getBoundingClientRect();

    const total = intro.offsetHeight-window.innerHeight;

    const progress = Math.max(0,Math.min(1,-rect.top/total));

    const index = Math.min(

        words.length-1,

        Math.floor(progress*words.length)

    );

    text.textContent=words[index];

    text.style.opacity=.35+progress;

    text.style.transform=`scale(${1+progress*0.012})`;

    text.style.letterSpacing=`${2+progress*3}px`;

});