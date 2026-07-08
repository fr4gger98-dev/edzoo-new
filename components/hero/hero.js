/*=========================================================
  HERO.JS
  Premium Hero Interactions
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initReveal();
    initCounters();
    initPipelineHover();
    initMagneticButtons();
    initParallax();
    initScrollIndicator();

});

/*=========================================================
  REVEAL ANIMATION
=========================================================*/

function initReveal(){

    const items = document.querySelectorAll(
        ".hero-content > *, .system-window, .floating-tag"
    );

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    },{

        threshold:0.15

    });

    items.forEach(item=>observer.observe(item));

}

/*=========================================================
  COUNTERS
=========================================================*/

function initCounters(){

    const numbers = document.querySelectorAll(".meta-item .number");

    numbers.forEach(number=>{

        const text = number.textContent;

        if(!/^\d+/.test(text)) return;

        const value = parseInt(text);

        let current = 0;

        const duration = 900;

        const start = performance.now();

        function animate(now){

            const progress = Math.min((now-start)/duration,1);

            current = Math.floor(progress*value);

            if(text.includes("%")){

                number.textContent = current + "%";

            }

            else{

                number.textContent = String(current).padStart(2,"0");

            }

            if(progress<1){

                requestAnimationFrame(animate);

            }

            else{

                number.textContent=text;

            }

        }

        requestAnimationFrame(animate);

    });

}

/*=========================================================
  PIPELINE CARD HOVER
=========================================================*/

function initPipelineHover(){

    const cards = document.querySelectorAll(".pipeline-card");

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            cards.forEach(c=>c.classList.remove("active"));

            card.classList.add("active");

        });

    });

}

/*=========================================================
  MAGNETIC BUTTONS
=========================================================*/

function initMagneticButtons(){

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button=>{

        button.addEventListener("mousemove",(e)=>{

            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const moveX = (x-rect.width/2)*0.18;

            const moveY = (y-rect.height/2)*0.18;

            button.style.transform =
                `translate(${moveX}px, ${moveY}px)`;

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform="translate(0,0)";

        });

    });

}

/*=========================================================
  HERO PARALLAX
=========================================================*/

function initParallax(){

    const hero = document.querySelector(".hero");

    if(!hero) return;

    const gradient = document.querySelector(".hero-gradient");

    const windowUI = document.querySelector(".system-window");

    const tags = document.querySelectorAll(".floating-tag");

    hero.addEventListener("mousemove",(e)=>{

        const rect = hero.getBoundingClientRect();

        const x = (e.clientX-rect.left)/rect.width-.5;

        const y = (e.clientY-rect.top)/rect.height-.5;

        if(windowUI){

            windowUI.style.transform=
                `rotateY(${x*8}deg)
                 rotateX(${-y*8}deg)
                 translateZ(0)`;
        }

        if(gradient){

            gradient.style.transform=
                `translate(${x*40}px,${y*40}px)`;
        }

        tags.forEach((tag,index)=>{

            const speed=(index+1)*8;

            tag.style.transform=
                `translate(${x*speed}px,${y*speed}px)`;

        });

    });

    hero.addEventListener("mouseleave",()=>{

        if(windowUI){

            windowUI.style.transform="";

        }

        if(gradient){

            gradient.style.transform="";

        }

        tags.forEach(tag=>{

            tag.style.transform="";

        });

    });

}

/*=========================================================
  SCROLL INDICATOR
=========================================================*/

function initScrollIndicator(){

    const indicator=document.querySelector(".scroll-indicator");

    if(!indicator) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY>120){

            indicator.style.opacity="0";

            indicator.style.pointerEvents="none";

        }

        else{

            indicator.style.opacity="1";

            indicator.style.pointerEvents="auto";

        }

    });

}

/*=========================================================
  PIPELINE FLOW
=========================================================*/

const lines=document.querySelectorAll(".pipeline-line");

setInterval(()=>{

    lines.forEach(line=>{

        line.classList.remove("animate");

        void line.offsetWidth;

        line.classList.add("animate");

    });

},2500);

/*=========================================================
  TILT EFFECT
=========================================================*/

const windowUI=document.querySelector(".system-window");

if(windowUI){

    windowUI.addEventListener("mousemove",(e)=>{

        const rect=windowUI.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateX=((y/rect.height)-0.5)*-10;

        const rotateY=((x/rect.width)-0.5)*10;

        windowUI.style.transform=
            `perspective(1200px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });

    windowUI.addEventListener("mouseleave",()=>{

        windowUI.style.transform=
            "perspective(1200px) rotateX(0) rotateY(0)";

    });

}

/*=========================================================
  SMOOTH FLOATING TAG LOOP
=========================================================*/

const tags=document.querySelectorAll(".floating-tag");

let angle=0;

function floatLoop(){

    angle+=0.01;

    tags.forEach((tag,index)=>{

        const x=Math.sin(angle+index)*5;

        const y=Math.cos(angle+index)*8;

        tag.style.translate=`${x}px ${y}px`;

    });

    requestAnimationFrame(floatLoop);

}

floatLoop();