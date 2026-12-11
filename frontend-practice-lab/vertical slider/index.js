// Select both slide trackers
const leftTrack = document.querySelector('.left-slide .slide-tracker');
const rightTrack = document.querySelector('.right-slide .slide-tracker');

// Select both buttons
const leftBtn = document.querySelector('.left-btn');
const rightBtn = document.querySelector('.right-btn');
let currentSlide = 0;
const totalSlide = 6;

rightBtn.addEventListener('click',()=>{
      if(currentSlide < totalSlide - 1) {
    currentSlide++;
    moveSlider();
      }
});

leftBtn.addEventListener('click',()=>{
    if(currentSlide > 0){
    currentSlide--;
moveSlider();
    }
});
function moveSlider() {
    const offset = currentSlide * -100;
    leftTrack.style.transform = `translateX(${offset}%)`;
    rightTrack.style.transform = `translateX(${offset}%)`;
}
