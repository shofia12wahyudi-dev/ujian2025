let total = 0;
let done = 0;



function addTask() {
  const input = document.getElementById("taskInput");
  const list = document.getElementById("taskList");

  if (input.value === "") return;

  const li = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = input.value;

  const actions = document.createElement("div");
  actions.className = "actions";

  const checkBtn = document.createElement("button");
  checkBtn.textContent = "✔";
  checkBtn.className = "check";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.className = "delete";

  checkBtn.onclick = function () {
    li.classList.toggle("done");

    if (li.classList.contains("done")) {
      done++;
    } else {
      done--;
    }
    updateProgress();
  };

  deleteBtn.onclick = function () {
    if (li.classList.contains("done")) {
      done--;
    }
    total--;
    li.remove();
    updateProgress();
  };

  actions.appendChild(checkBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(text);
  li.appendChild(actions);

  list.appendChild(li);
  total++;
  input.value = "";
  updateProgress();
}

function updateProgress() {
  document.getElementById("done").textContent = done;
  document.getElementById("total").textContent = total;

  let percent = total === 0 ? 0 : (done / total) * 100;
  document.querySelector(".fill").style.width = percent + "%";
}