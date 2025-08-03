document.addEventListener("DOMContentLoaded", () => {
 
    const window_width = window.innerWidth;
    const wrapperWidth = 100;

    const finalPosition = window_width - wrapperWidth;

    const steps = finalPosition /6;

    const tl = gsap.timeline();

    tl.to('.count',{
        x:-900 ,
        duration:0.8,
        delay:0.4,
        ease:'power4.inOut'
    });

    for(let i = 1 ; i<= 6 ; i++){
        tl.to(".count",{
            x: -900 + i * 180,
            duration:0.8,
            ease:"power4.inOut",
            onStart:function(){
                gsap.to(".count-wrapper",{
                    x:steps * i,
                    duration:0.8,
                    ease:"power4.inOut",
                })
            }
        })
    }


    gsap.set(".revealer svg",{scale:0});
    const delay_svg = [6,6.5,7];

    document.querySelectorAll(".revealer svg").forEach((value,index)=>{
        gsap.to(value,{
            scale:45,
            duration:1.5,
            ease:"power4.inOut",
            delay:delay_svg[index],
            onComplete : ()=>{
                if(index === delay_svg.length - 1){
                    document.querySelector(".loader").remove();
                }
            }
        })
    });

    gsap.to(".header h1",{
        onStart:()=>{
            gsap.to(".toggle-btn",{
                scale:1,
                duration:1,
                ease:"power4.inOut"
            });

             gsap.to(".line p",{
                duration:1,
                y:0,
                ease:"power4.inOut",
                stagger:0.1
            })

        },

        rotateY:0,
        opacity:1,
        duration:2,
        ease:"power3.inOut",
        delay:8

    })




});