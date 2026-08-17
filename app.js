
const taskInput = document.getElementById("taskInput");

const categoryInput =document.getElementById("categoryInput");

const dateInput =document.getElementById("dateInput");

const addTaskBtn =document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const searchInput =document.getElementById("searchInput");

const emptyState =document.getElementById("emptyState");




let tasks =JSON.parse(localStorage.getItem("todoifyTasks")) || [];

let currentFilter = "all";

let currentCategory = null;




function saveTasks() {
      localStorage.setItem(
        "todoifyTasks",
        JSON.stringify(tasks)
    );

}




function addTask() {

    const text =
        taskInput.value.trim();

    if (!text) {

        alert("Please enter a task.");

        taskInput.focus();

        return;
    }


    const task = {

        id: Date.now(),

        text: text,

        category:
            categoryInput.value,

        date:
            dateInput.value,

        completed: false,

        important: false

    };


    tasks.unshift(task);

    saveTasks();

    taskInput.value = "";

    dateInput.value = "";

    currentFilter = "all";

    currentCategory = null;

    updateUI();

}




function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed =
                !task.completed;

        }

        return task;

    });


    saveTasks();

    updateUI();

}



function toggleImportant(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.important =
                !task.important;

        }

        return task;

    });


    saveTasks();

    updateUI();

}




function deleteTask(id) {

    tasks =
        tasks.filter(task => task.id !== id);

    saveTasks();

    updateUI();

}




function formatDate(dateString) {

    if (!dateString) {

        return "No deadline";

    }


    const date =
        new Date(dateString + "T00:00:00");


    const today =
        new Date();

    today.setHours(0, 0, 0, 0);


    const tomorrow =
        new Date(today);

    tomorrow.setDate(
        tomorrow.getDate() + 1
    );


    if (
        date.getTime() ===
        today.getTime()
    ) {

        return "Today";

    }


    if (
        date.getTime() ===
        tomorrow.getTime()
    ) {

        return "Tomorrow";

    }


    return date.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric"
        }
    );

}




function isToday(dateString) {

    if (!dateString) return false;

    const date =
        new Date(dateString + "T00:00:00");

    const today =
        new Date();

    return (
        date.getFullYear() ===
            today.getFullYear() &&

        date.getMonth() ===
            today.getMonth() &&

        date.getDate() ===
            today.getDate()
    );

}




function getFilteredTasks() {

    let filtered = [...tasks];


    

    if (currentFilter === "pending") {

        filtered =
            filtered.filter(
                task => !task.completed
            );

    }


    if (currentFilter === "completed") {

        filtered =
            filtered.filter(
                task => task.completed
            );

    }


    if (currentFilter === "today") {

        filtered =
            filtered.filter(
                task => isToday(task.date)
            );

    }


    if (currentFilter === "important") {

        filtered =
            filtered.filter(
                task => task.important
            );

    }


    

    if (currentCategory) {

        filtered = filtered.filter(
                task =>
                    task.category ===
                    currentCategory
            );

    }


   

    const search =searchInput.value
            .trim()
            .toLowerCase();


    if (search) {

        filtered = filtered.filter(task =>
                task.text
                    .toLowerCase()
                    .includes(search)
            );

    }


    return filtered;

}




function renderTasks() {

    taskList.innerHTML = "";


    const filteredTasks =
        getFilteredTasks();


    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

        return;

    }


    emptyState.style.display = "none";


    filteredTasks.forEach(task => {

        const taskElement =
            document.createElement("div");


        taskElement.className = "task";


        if (task.completed) {

            taskElement.classList.add(
                "completed"
            );

        }


        const dateClass =
            isToday(task.date)
                ? "today"
                : "";


        taskElement.innerHTML = `

            <div
                class="task-checkbox"
                onclick="toggleTask(${task.id})"
            >

                <i class="fa-solid fa-check"></i>

            </div>


            <div class="task-info">

                <div class="task-title">

                    ${escapeHTML(task.text)}

                </div>


                <div class="task-meta">

                    <span
                        class="task-category category-${task.category}"
                    >

                        ${task.category}

                    </span>


                    <span
                        class="task-date ${dateClass}"
                    >

                        <i class="fa-regular fa-calendar"></i>

                        ${formatDate(task.date)}

                    </span>

                </div>

            </div>


            <div class="task-actions">

                <button
                    class="task-action star
                    ${task.important ? "active" : ""}"
                    onclick="toggleImportant(${task.id})"
                    title="Important"
                >

                    <i class="fa-${
                        task.important
                            ? "solid"
                            : "regular"
                    } fa-star"></i>

                </button>


                <button
                    class="task-action delete"
                    onclick="deleteTask(${task.id})"
                    title="Delete"
                >

                    <i class="fa-regular fa-trash-can"></i>

                </button>

            </div>

        `;


        taskList.appendChild(taskElement);

    });

}



function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

function updateStats() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const pending =
        total - completed;


    const important =
        tasks.filter(
            task => task.important
        ).length;


    const today =
        tasks.filter(
            task => isToday(task.date)
        ).length;


    document.getElementById(
        "totalTasks"
    ).textContent = total;


    document.getElementById(
        "completedTasks"
    ).textContent = completed;


    document.getElementById(
        "pendingTasks"
    ).textContent = pending;


    document.getElementById(
        "importantTasks"
    ).textContent = important;


    document.getElementById(
        "sideTotal"
    ).textContent = total;


    document.getElementById(
        "sideToday"
    ).textContent = today;


    document.getElementById(
        "sideCompleted"
    ).textContent = completed;


    document.getElementById(
        "sideImportant"
    ).textContent = important;


    updateCategoryCount(
        "Work",
        "workCount"
    );

    updateCategoryCount(
        "Study",
        "studyCount"
    );

    updateCategoryCount(
        "Personal",
        "personalCount"
    );

    updateCategoryCount(
        "Other",
        "otherCount"
    );

}




function updateCategoryCount(
    category,
    elementId
) {

    const count =
        tasks.filter(
            task =>
                task.category === category
        ).length;


    document.getElementById(
        elementId
    ).textContent = count;

}



function updateUI() {

    updateStats();

    renderTasks();

    updateActiveFilters();

}



document
    .querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                currentFilter =
                    button.dataset.filter;

                currentCategory = null;

                updateUI();

            }
        );

    });




document
    .querySelectorAll(".nav-item")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                currentFilter =
                    button.dataset.filter;

                currentCategory = null;

                updateUI();

            }
        );

    });




document
    .querySelectorAll(".category-item")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                currentCategory =
                    button.dataset.category;

                currentFilter = "all";

                updateUI();

            }
        );

    });


function updateActiveFilters() {

    document
        .querySelectorAll(".filter")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter ===
                    currentFilter &&
                !currentCategory
            );

        });


    document
        .querySelectorAll(".nav-item")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter ===
                    currentFilter &&
                !currentCategory
            );

        });

}




searchInput.addEventListener(
    "input",
    renderTasks
);




addTaskBtn.addEventListener(
    "click",
    addTask
);




taskInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            addTask();

        }

    }
);
   document .getElementById("darkBtn")
   document .addEventListener(
        "click",
        () => {

            document.body.classList.add(
                "dark"
            );

            localStorage.setItem(
                "todoifyTheme",
                "dark"
            );

        }
    );




document
    .getElementById("lightBtn")
    .addEventListener(
        "click",
        () => {

            document.body.classList.remove(
                "dark"
            );

            localStorage.setItem(
                "todoifyTheme",
                "light"
            );

        }
    );




document
    .getElementById("menuBtn")
    .addEventListener(
        "click",
        () => {

            document
                .querySelector(".sidebar")
                .classList.toggle("open");

        }
    );




const savedTheme =
    localStorage.getItem(
        "todoifyTheme"
    );


if (savedTheme === "dark") {

    document.body.classList.add("dark");

}



updateUI();

