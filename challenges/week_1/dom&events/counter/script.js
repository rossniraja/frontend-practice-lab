let count=0;
const countDisplay=document.querySelector("#count");
const increaseBtn =document.querySelector("#increase");
const decreaseBtn =document.querySelector("#decrease");
const resetBtn =document.querySelector("#reset");
increaseBtn.addEventListener("click",()=>{
    count++;
    countDisplay.textContent=count;
});
decreaseBtn.addEventListener("click",()=>{
    count--;
    countDisplay.textContent=count;
});
resetBtn.addEventListener("click",()=>{
count=0;
countDisplay.textContent=count;
});