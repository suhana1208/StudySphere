// -------- STUDY PLANNER --------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const subject = document.getElementById("subject");
  const priority = document.getElementById("priority");

  if (!taskInput.value.trim()) return;

  tasks.push({
    text: taskInput.value,
    subject: subject.value,
    priority: priority.value,
    done: false
  });

  taskInput.value = "";
  saveTasks();
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  saveTasks();
}

function renderTasks() {
  if (!taskList) return;
  taskList.innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";
    li.innerHTML = `
      ${task.text} (${task.subject}, ${task.priority})
      <button onclick="toggleTask(${i})">✔</button>
    `;
    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

// -------- POMODORO WATCH --------
let time = 1500;
let timer;
let sessions = Number(localStorage.getItem("sessions")) || 0;

const timeEl = document.getElementById("time");
const sessionEl = document.getElementById("sessions");

if (sessionEl) sessionEl.innerText = sessions;

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    time--;
    updateTime();

    if (time === 0) {
      clearInterval(timer);
      timer = null;
      sessions++;
      localStorage.setItem("sessions", sessions);
      time = 300;
      alert("Focus session completed! Take a break.");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  time = 1500;
  updateTime();
}

function updateTime() {
const circle = document.querySelector(".progress");

if (circle) {
  const total = 1500;
  const offset = 565 - (time / total) * 565;
  circle.style.strokeDashoffset = offset;
}

  if (!timeEl) return;
  const m = String(Math.floor(time / 60)).padStart(2, "0");
  const s = String(time % 60).padStart(2, "0");
  timeEl.innerText = `${m}:${s}`;
}

updateTime();
