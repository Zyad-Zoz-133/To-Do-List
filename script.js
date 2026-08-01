// Buttons
const addBtn = document.querySelector("#green");
const searchBtn = document.querySelector("#blue");

const addTaskBtn = document.querySelector("#add");
const cancelCreateBtn = document.querySelector("#cancel-creat");

const editBtn = document.querySelector("#Edit");
const cancelEditBtn = document.querySelector("#cancel-edit");

const searchTaskBtn = document.querySelector("#search-btn");
const cancelSearchBtn = document.querySelector("#cancel-search");

const deleteAllBtn = document.querySelector("#delete-all");

// Inputs
const createInput = document.querySelector("#create");
const editInput = document.querySelector("#edit");
const searchInput = document.querySelector("#search");

// Containers
const addTaskContainer = document.querySelector(".add-task");
const editTaskContainer = document.querySelector(".edit-task");
const searchTaskContainer = document.querySelector(".search-task");

const taskContainer = document.querySelector(".task-container");

const overlay = document.querySelector(".overlay");
const alarm = document.querySelector("#alarm");

// Task Counter
const totalTasks = document.querySelector(".task-counter p:nth-child(1) span");
const completedTasks = document.querySelector(
  ".task-counter p:nth-child(2) span",
);
const remainingTasks = document.querySelector(
  ".task-counter p:nth-child(3) span",
);
const progress = document.querySelector(".task-counter p:nth-child(4) span");

isEmpty();

addBtn.addEventListener("click", function () {
  toggleContainer(addTaskContainer);
   setTimeout(() => {
     createInput.focus();
   }, 200);
});

addTaskBtn.addEventListener("click", function () {
  if (createInput.value == "") {
    alarm_("You can not add an empty task", "cancel");
  } else {
    alarm_("Task added succesfuly", "add");
    let element = document.createElement("div");
    let btnContainer = document.createElement("div");
    let taskName = document.createElement("span");
    taskName.textContent = createInput.value;
    let complete = document.createElement("button");
    complete.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
`;

    let edit = document.createElement("button");
    edit.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
    </svg>
`;
    let remove = document.createElement("button");
    remove.innerHTML = `
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 18 18"
    >
        <path
            d="M3.40771 5L3.90253 14.3892C3.97873 15.8531 5.18472 17 6.64862 17H11.3527C12.8166 17 14.0226 15.853 14.0988 14.3896L14.5936 5H3.40771Z"
            fill="currentColor"
        ></path>

        <path
            d="M15.25 4H12V2.75C12 1.7852 11.2148 1 10.25 1H7.75C6.7852 1 6 1.7852 6 2.75V4H2.75C2.3359 4 2 4.3359 2 4.75C2 5.1641 2.3359 5.5 2.75 5.5H15.25C15.6641 5.5 16 5.1641 16 4.75C16 4.3359 15.6641 4 15.25 4ZM7.5 2.75C7.5 2.6143 7.6143 2.5 7.75 2.5H10.25C10.3857 2.5 10.5 2.6143 10.5 2.75V4H7.5V2.75Z"
            fill="currentColor"
        ></path>
    </svg>
`;
    complete.classList.add("hover", "add");
    edit.classList.add("hover", "edit-color");
    remove.classList.add("hover", "cancel");
    element.classList.add("task");
    complete.addEventListener("click", function () {
      completeTask(element, complete);
    });
    remove.addEventListener("click", function () {
      deleteTask(element);
    });
    edit.addEventListener("click", function () {
      editTask(element);
    });

    btnContainer.append(complete, edit, remove);
    btnContainer.classList.add("flex");

    element.appendChild(taskName);
    element.appendChild(btnContainer);
    taskContainer.appendChild(element);

    createInput.value = "";
    toggleContainer(addTaskContainer);
    updateCounter();
    isEmpty();
  }
});

deleteAllBtn.addEventListener("click", function () {
  let tasks = document.querySelectorAll(".task");
  tasks.forEach((task) => {
    task.remove();
    updateCounter();
  });
  isEmpty();
});

searchBtn.addEventListener("click", function () {
  let task = document.querySelectorAll(".task");
  if (task.length === 0) {
    alarm_("You don't have any tasks yet 📝", "edit-color");
  } else {
    toggleContainer(searchTaskContainer);
     setTimeout(() => {
       searchInput.focus();
     }, 200);
    searchInput.addEventListener("input", search);
    search();
    cancelSearchBtn.addEventListener("click", function () {
      toggleContainer(searchTaskContainer);
    });
    searchTaskBtn.addEventListener("click", function () {
      toggleContainer(searchTaskContainer);
    });
  }
});

function completeTask(element, complete) {
  let taskName = element.querySelector("span");

  taskName.classList.toggle("complete-task");

  if (taskName.classList.contains("complete-task")) {
    complete.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2.5"
           stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `;
    updateCounter();
  } else {
    complete.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2.5"
           stroke-linecap="round"
           stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    `;
    updateCounter();
  }
}

function editTask(element) {
  let taskName = element.querySelector("span");

  editInput.value = taskName.textContent;
  toggleContainer(editTaskContainer);
   setTimeout(() => {
     editInput.focus();
   }, 200);

  editBtn.onclick = function () {
    if (editInput.value == "") {
      alarm_("You can not add an empty task", "cancel");
      return;
    }

    alarm_("Edited task succesfully", "add");
    taskName.textContent = editInput.value;

    toggleContainer(editTaskContainer);
  };
}

function deleteTask(element) {
  element.remove();
  updateCounter();
  isEmpty();
}

function alarm_(message, class_) {
  alarm.textContent = message;
  alarm.classList.add(class_);
  alarm.classList.add("show");
  setTimeout(function () {
    alarm.classList.remove("show");
    alarm.classList.remove(class_);
  }, 2000);
}

function toggleContainer(container) {
  container.classList.toggle("show");
  overlay.classList.toggle("show");
}

cancelCreateBtn.addEventListener("click", function () {
  toggleContainer(addTaskContainer);
});

cancelEditBtn.addEventListener("click", function () {
  toggleContainer(editTaskContainer);
});

cancelSearchBtn.addEventListener("click", function () {
  toggleContainer(searchTaskContainer);
});

function updateCounter() {
  let task = document.querySelectorAll(".task");
  totalTasks.textContent = task.length;
  let completed = document.querySelectorAll(".complete-task");
  completedTasks.textContent = completed.length;
  let remaining = task.length - completed.length;
  remainingTasks.textContent = remaining;

  if (task.length == 0) {
    progress.textContent = "0";
    return;
  }

  progress.textContent = Math.round((completed.length / task.length) * 100);
}

function isEmpty() {
  let tasks = document.querySelectorAll(".task");
  let emptyMessage = taskContainer.querySelector("h2");

  if (tasks.length === 0) {
    if (!emptyMessage) {
      taskContainer.innerHTML =
        '<h2 class="empty-message">No tasks yet 📝</h2>';
    }
  } else {
    if (emptyMessage) {
      emptyMessage.remove();
    }
  }
}

function search() {
  let tasks = document.querySelectorAll(".task");
  let searchValue = searchInput.value.toLowerCase();

  if (searchValue === "") {
    tasks.forEach((task) => {
      task.style.display = "";
    });

    return;
  }

  tasks.forEach((task) => {
    let taskName = task.querySelector("span").textContent.toLowerCase();

    if (taskName.includes(searchValue)) {
      task.style.display = "";
    } else {
      task.style.display = "none";
    }
  });
}

// TODO add tasks local storage