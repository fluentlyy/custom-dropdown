let button = document.querySelector("#button");
let buttonTxt = document.querySelector("#button-text");
let list = document.querySelector("#list");
let listLi = document.querySelectorAll("#list-li");
let arr = document.querySelector("#arrow");

button.addEventListener("click", listFun);
list.addEventListener("click", function (e) {
  if (e.target.matches("li")) {
    buttonTxt.innerHTML = e.target.innerHTML;
  }
  listFun();
});
function listFun() {
  list.classList.toggle("list-display");
  if (list.classList.contains("list-display")) {
    arr.style.transform = "rotate(180deg)";
  } else {
    arr.style.transform = "rotate(360deg)";
  }
}
