const btn1 = document.querySelector(".btn-1");
const para1 = document.querySelector(".para-1");

console.log(btn1);
btn1.addEventListener("click", ()=> {
  para1.textContent = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus, unde!'

  setTimeout(() => {
    para1.textContent = ''
  }, 2000)
})

