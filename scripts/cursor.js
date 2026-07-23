const dot=document.querySelector(".cursor-dot");
const ring=document.querySelector(".cursor-ring");

let mouseX=0;
let mouseY=0;

window.addEventListener("mousemove",(e)=>{

    mouseX=e.clientX;
    mouseY=e.clientY;

    dot.style.left=mouseX+"px";
    dot.style.top=mouseY+"px";

});

function animate(){

    const ringX=parseFloat(ring.style.left)||mouseX;
    const ringY=parseFloat(ring.style.top)||mouseY;

    ring.style.left=ringX+(mouseX-ringX)*0.18+"px";
    ring.style.top=ringY+(mouseY-ringY)*0.18+"px";

    requestAnimationFrame(animate);

}

animate();

document.querySelectorAll("a,button,.glass-card,.tech,.community-card").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        ring.style.width="80px";
        ring.style.height="80px";

        ring.style.borderColor="#00E5FF";

        dot.style.background="#00E5FF";

    });

    item.addEventListener("mouseleave",()=>{

        ring.style.width="42px";
        ring.style.height="42px";

        ring.style.borderColor="rgba(0,229,255,.55)";

        dot.style.background="white";

    });

});

