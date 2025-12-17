let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  const date = document.getElementById("date").value;
  const error = document.getElementById("error");

  error.textContent = "";

  if (!title || !desc || !date) {
    error.textContent = "All fields required";
    return;
  }

  tasks.push({
    id: Date.now(),
    title,
    desc,
    date,
    completed: false,
    reminded: false
  });

  save();
  clear();
}

function toggle(id) {
  const t = tasks.find(x => x.id === id);
  t.completed = !t.completed;
  save();
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
}

function render() {
  const list = document.getElementById("taskList");
  const filter = document.getElementById("filter").value;
  list.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  tasks.forEach(t => {
    if (
      (filter === "completed" && !t.completed) ||
      (filter === "pending" && t.completed) ||
      (filter === "overdue" && (t.date >= today || t.completed))
    ) return;

    const div = document.createElement("div");
    div.className = "task";

    if (t.completed) div.classList.add("completed");
    else if (t.date < today) div.classList.add("overdue");
    else div.classList.add("pending");

    div.innerHTML = `
      <h4>${t.title}</h4>
      <p>${t.desc}</p>
      <small>Due: ${t.date}</small>
      <div class="actions">
        <button onclick="toggle(${t.id})">Toggle</button>
        <button onclick="removeTask(${t.id})">Delete</button>
      </div>
    `;

    list.appendChild(div);

    // Reminder (only once)
    if (!t.completed && t.date === today && !t.reminded) {
      alert(`Reminder: ${t.title} is due today`);
      t.reminded = true;
      save();
    }
  });
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function clear() {
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("date").value = "";
}

render();
