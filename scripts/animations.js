const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let value = 0;

            const increment = target / 120;

            function update(){

                value += increment;

                if(value < target){

                    counter.innerText = Math.floor(value).toLocaleString("pt-BR");

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = target.toLocaleString("pt-BR");

                }

            }

            update();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});