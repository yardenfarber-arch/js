let redb = document.getElementById("red");
let blueb = document.getElementById("blue");
let greenb = document.getElementById("green"); 

let myDiv = document.getElementById("MyId");

redb.onclick = function() {
    myDiv.classList.add("red");
    myDiv.classList.remove("blue", "green"); 
}

blueb.onclick = function() {
    myDiv.classList.add("blue");
    myDiv.classList.remove("red", "green");
}

greenb.onclick = function() {
    myDiv.classList.add("green");
    myDiv.classList.remove("red", "blue");
}

let myDiv2 = document.getElementById("task2");
let colorsd = document.getElementById("colorsd");

colorsd.onclick = function() {
    myDiv2.classList.toggle("light-theme");  
    myDiv2.classList.toggle("dark-theme");  
}
let seedBtn = document.getElementById("seed");
let ptask3 = document.querySelector(".task3"); 


seedBtn.onclick = function() {
    ptask3.classList.toggle("hidden");
}

 
var tabTexts = ["ברוך הבא", "למידע נוסף", "צור קשר"];
var displayDiv = document.getElementById("display");


function showTab(index) {
    displayDiv.textContent = tabTexts[index];
}
function changeColor(item){
  item.classList.toggle("red");
}