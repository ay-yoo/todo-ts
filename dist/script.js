"use strict";
let todos = [];
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const doingList = document.getElementById("doing-list");
const doneList = document.getElementById("done-list");
function addTodo() {
    const text = input.value.trim();
    if (text === "")
        return;
    const newTodo = {
        id: Date.now(),
        text: text,
        isCompleted: false,
    };
    todos.push(newTodo);
    input.value = "";
    render();
}
function toggleTodo(id) {
    todos = todos.map((todo) => todo.id === id ? Object.assign(Object.assign({}, todo), { isCompleted: !todo.isCompleted }) : todo);
    render();
}
function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    render();
}
function render() {
    doingList.innerHTML = "";
    doneList.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${todo.text}</span>
            ${todo.isCompleted
            ? `<button class="btn-small delete-btn" onclick="deleteTodo(${todo.id})">삭제</button>`
            : `<button class="btn-small done-btn" onclick="toggleTodo(${todo.id})">완료</button>`}
        `;
        if (todo.isCompleted) {
            doneList.appendChild(li);
        }
        else {
            doingList.appendChild(li);
        }
    });
}
addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter")
        addTodo();
});
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;
