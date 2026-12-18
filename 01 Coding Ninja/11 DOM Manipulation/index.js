/********* DOM Manipulattion ***********/
// let title = document.querySelector('.title')
// title.style.color = 'red'

/********** DOM Selector-01 ***********/
// console.log(document.querySelector(".title"));
// console.log(document.querySelector("#paragraph"));
// console.log(document.querySelector("h4"));

/********** DOM Selector-02 ***********/
// console.log(document.getElementById('paragraph'));
// console.log(document.getElementsByClassName('title'));
// console.log(document.getElementsByTagName('h4'));

// const title = document.querySelector(".title")
// title.style.color = 'red';
// title.style.background = 'yellow'

/********** create an element *********/
// const btn = document.createElement("button");
// btn.textContent = 'Click here'
// btn.className = 'btn'

// const division = document.querySelector('.div2');
// division.appendChild(btn)

/********** Remove element and event listeners ***********/
// document.querySelector('.inner-head').remove()

// const btn2 = document.querySelector('.btn-2')
// btn2.addEventListener("click", ()=>{
//   alert('this is the second button who manage from the JS boiler plate')
// });

// const btn3 = document.querySelector('.btn-3');
// let isRemove = false;
// btn3.addEventListener('click', ()=>{
//   document.querySelector('.div2 h1').remove()
// })


// const btn4 = document.querySelector('.btn-4');
// const title = document.querySelector('.title');
// let isRed = false
// btn4.addEventListener('click', ()=> {
//   isRed = !isRed;
//   if(isRed){
//     title.style.background = 'red'
//     title.style.color = 'white'
//   }else{
//     title.style.background = ''
//     title.style.color = ''
//   }
// })

// const paragraph = document.querySelector('#paragraph');

// paragraph.addEventListener('mouseenter', ()=>{
//     paragraph.style.background = 'blue'
//     paragraph.style.color = 'white'
// })
// paragraph.addEventListener('mouseleave', ()=>{
//     paragraph.style.background = ''
//     paragraph.style.color = ''
// })

let arr = [1, 2, 3, 4];

function swap(arr){
  for(let i=0; i< arr.length; i++){
    for(let j = i + 1; j<arr.length; j++){
      let temp;
      arr[i] = arr[j];
      arr[j] = temp;
      temp = arr[i]
    }
  } 
}

