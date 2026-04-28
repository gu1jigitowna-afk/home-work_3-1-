let paragraph = document.getElementById("text");
paragraph.textContent = "Привет";
paragraph.style.color = "blue";
paragraph.style.fontSize = "20px";

let li = document.createElement("li");
li.textContent = "Новый элемент";

document.getElementById("list").appendChild(li);