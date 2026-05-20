let home1 = document.getElementById("home-1")
let home2 = document.getElementById("home-2")
let home3 = document.getElementById("home-3")
let num1 = document.getElementById("num1")

let num2 = document.getElementById("num2")

let guest1 = document.getElementById("guest-1")
let guest2 = document.getElementById("guest-2")
let guest3 = document.getElementById("guest-3")

let count = 0
let countel = 0
function add1point(){
    count +=1
    num1.innerText = count
}
function add2point(){
    count +=2
    num1.innerText = count
}
function add3point(){
    count +=3
    num1.innerText = count
}


function addpoint1(){
    countel +=1
    num2.innerText = countel
}
function addpoint2(){
    countel +=2
    num2.innerText = countel
}
function addpoint3(){
    countel +=3
    num2.innerText = countel
}