let box = document.getElementById("box");
let colorBtn = document.getElementById("colorBtn");

colorBtn.onclick = function() {
    let color = "#" + Math.floor(Math.random()*16777215).toString(16);
    box.style.backgroundColor = color;
};

let input = document.getElementById("input");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("list");

addBtn.onclick = function() {
    let li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);
    input.value = "";
};