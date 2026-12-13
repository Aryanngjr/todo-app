let inp = document.querySelector(".text-box");
let form = document.querySelector("#task-form")
let submitButton = document.querySelector(".submit-btn")
let ul = document.querySelector("ul");
let value;


inp.addEventListener("input", function(e){
    if(e.target.value !== undefined){
        value = e.target.value;
    }
})
form.addEventListener('submit', function(e){
    e.preventDefault();

    if(!value) return;

    let li = document.createElement("li");
    let p = document.createElement("p");
    let btn = document.createElement("Button");

    ul.append(li);
    li.classList.add("list-items")
    li.append(p);
    p.classList.add("text")
    p.textContent = value;
    li.append(btn);
    btn.textContent = "Del";

    inp.value = "";
    value = inp.value;
})


ul.addEventListener('click', (e)=>{
      let li = e.target.closest("li");

    if (!li) return;

    if (e.target.matches("button")) {
        li.remove();
        return;
    }

    let p = li.querySelector("p");
    p.classList.toggle("completed");
})


document.addEventListener('click',(e)=>{
    let h2 = e.target.closest("h2");
    if(e.target.matches("h2")){
        h2.remove();
    }
})