const  page =document.querySelector("#page")
const themeBtn= document.querySelector("#themeBtn")
themeBtn.addEventListener("click",()=>{
page.classList.toggle("dark");
});