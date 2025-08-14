const todoInput = document.getElementById("todo-input");
const todoContainer = document.getElementById("container"); 
let index = 1;
todoContainer.innerHTML = localStorage.getItem("todosHTML");


function addTodo() {
    const htmlToAdd = `<div class="todo" id="${index}">
        <p>${todoInput.value}</p>
        <div>
          <button onclick="deleteTodo(${index})">delete </button>
          <button onclick="markAsDone(${index})">Mark as done</button>
        </div>
     </div>`;

    index++;
 
    todoContainer.innerHTML = todoContainer.innerHTML + htmlToAdd;

    todoInput.value = "";

}

function deleteTodo(id) {
    const elementToDelete = document.getElementById(id);
    todoContainer.removeChild(elementToDelete);
}

function markAsDone(id) {
    const el = document.getElementById(id);
    el.classList.toggle("completed");
}