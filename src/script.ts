interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
}

let todos: Todo[] = [];

const input = document.getElementById("todo-input") as HTMLInputElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const doingList = document.getElementById("doing-list") as HTMLUListElement;
const doneList = document.getElementById("done-list") as HTMLUListElement;

function addTodo(): void {
  const text = input.value.trim();
  if (text === "") return;

  const newTodo: Todo = {
    id: Date.now(),
    text: text,
    isCompleted: false,
  };

  todos.push(newTodo);
  input.value = "";
  render();
}

function toggleTodo(id: number): void {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
  );
  render();
}

function deleteTodo(id: number): void {
  todos = todos.filter((todo) => todo.id !== id);
  render();
}

function render(): void {
  doingList.innerHTML = "";
  doneList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <span>${todo.text}</span>
            ${
              todo.isCompleted
                ? `<button class="btn-small delete-btn" onclick="deleteTodo(${todo.id})">삭제</button>`
                : `<button class="btn-small done-btn" onclick="toggleTodo(${todo.id})">완료</button>`
            }
        `;

    if (todo.isCompleted) {
      doneList.appendChild(li);
    } else {
      doingList.appendChild(li);
    }
  });
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", (e: KeyboardEvent) => {
  if (e.key === "Enter") addTodo();
});

(window as any).toggleTodo = toggleTodo;
(window as any).deleteTodo = deleteTodo;
