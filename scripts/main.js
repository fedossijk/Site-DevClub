const cards = document.querySelectorAll(".timeline-card");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.3
});


cards.forEach(card=>observer.observe(card));

const mouseLight = document.querySelector(".mouse-light");

window.addEventListener("mousemove",(e)=>{

    mouseLight.style.left=e.clientX+"px";

    mouseLight.style.top=e.clientY+"px";

});


document.querySelectorAll(".glass-card,.btn,.tech").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        mouseLight.style.opacity="1";

        mouseLight.style.transform="translate(-50%,-50%) scale(1.3)";

    });

    item.addEventListener("mouseleave",()=>{

        mouseLight.style.opacity=".75";

        mouseLight.style.transform="translate(-50%,-50%) scale(1)";

    });

});