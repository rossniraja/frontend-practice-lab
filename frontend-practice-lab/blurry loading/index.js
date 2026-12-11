const text = document.querySelector(".loading-text")
const image = document.querySelector(".bg")

let load = 0;
let timer = setInterval(() => {
load++;
text.innerText = load + "%";
image.style.filter = `blur(${70 - load}px)`;
if (load == 100){
    clearInterval(timer)

}
console.log(load)
},30)