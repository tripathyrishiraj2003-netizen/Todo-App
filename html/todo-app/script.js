function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");
  li.textContent = task;

  // mark complete
  li.onclick = function () {
    li.style.textDecoration = "line-through";
  };

  // delete task on double click
  li.ondblclick = function () {
    li.remove();
  };

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}