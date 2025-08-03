


function startLoader(){

    const counterElement = document.querySelector(".counter");
    let currentValue = 0

    
    const timer = setInterval(() => {

        currentValue += Math.floor(Math.random() * 10) + 1;

        if (currentValue >= 100) {
        currentValue = 100;
        clearInterval(timer); 
        }
        counterElement.textContent = currentValue + "%";

  }, 200); 

    
   
}


startLoader();


gsap.from(".circles",{
    top:"-100%",
    ease:"elastic.out",
    delay:0.5,
    duration:2,
});

gsap.to(".circle-inner",{
    duration:1,
    width:75,
    hight:75,
    ease:"power4.inOut",
    delay:2,
});



gsap.to(".circle-inner-rotator",{
    duration:1,
    scale:1,
    ease:"power4.inOut",
    delay:2.5,
});

gsap.to(".circles",{
  
    duration:1.5,
    rotation:360,
    delay:3,
    ease:"power4.inOut",
});

gsap.to(".block",{
    display:"block",
    duration:0.7,
    height:'200px',
    delay:4,
    ease:"power4.inOut",
});

gsap.to(".block",{
   
    width:'800px',
    delay:4.5,
    ease:"power4.inOut",
});




gsap.fromTo(".container",{

    duration:2,
    left:'100%',
    scale:0.5,
    ease:"power4,inOut",
   delay:4,
},{

   duration:2,
    left:'50%',
    scale:0.5,
    ease:"power4,inOut",
    transform:"translateX(-50%)",
    delay:4,

});




gsap.to(".container",{
    scale:1,
    ease:"power4.inOut",
    delay:6,
})