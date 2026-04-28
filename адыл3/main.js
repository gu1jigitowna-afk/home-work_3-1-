let input = document.getElementById("input");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("list");

addBtn.onclick = function() {
    let li = document.createElement("li");
    li.textContent = input.value;

    li.onclick = function() {
        li.classList.toggle("do-list");
    };

    list.appendChild(li);
    input.value = "";
};

let allBtn = document.getElementById("allBtn");
let activeBtn = document.getElementById("activeBtn");
let doneBtn = document.getElementById("doneBtn");

allBtn.onclick = function() {
    let items = document.querySelectorAll("#list li");
    items.forEach(function(item) {
        item.style.display = "list-item";
    });
};

activeBtn.onclick = function() {
    let items = document.querySelectorAll("#list li");
    items.forEach(function(item) {
        if (!item.classList.contains("do-list")) {
            item.style.display = "list-item";
        } else {
            item.style.display = "none";
        }
    });
};

doneBtn.onclick = function() {
    let items = document.querySelectorAll("#list li");
    items.forEach(function(item) {
        if (item.classList.contains("do-list")) {
            item.style.display = "list-item";
        } else {
            item.style.display = "none";
        }
    });
};