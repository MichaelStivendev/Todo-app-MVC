export class TaskView {
  constructor() {
    this.taskList = document.querySelector(".TaskList");
    this.input = document.querySelector(".tarea");
    this.submitTask = document.querySelector(".check");
    this.filterContainer = document.querySelector(".filter-tasK");
    this.filterType = "all";
    this.btnfilters = document.querySelectorAll(".filter-btn");
    this.btnTheme = document.querySelector(".toggle-theme");
    this.body = document.body;
    this.moonIcon = document.querySelector(".moon");
    this.sunIcon = document.querySelector(".sun");
    this.currentMode = null;
    this.#applyActiveFilter();
  }

  setupEventListeners(handler) {
    this.btnTheme.addEventListener("click", () => {
      handler();
    });
  }
  applyTheme(theme) {
    this.currentMode = theme;

    if (theme === "dark") {
      this.body.classList.add("dark-mode");
    } else {
      this.body.classList.remove("dark-mode");
    }

    this.body.classList.toggle("dark-mode");

    this.moonIcon.classList.toggle("hidden", theme === "dark");
    this.sunIcon.classList.toggle("hidden", theme === "light");
  }

  bindAddtask(handler) {
    const handleNewTask = (e) => {
      if (e instanceof PointerEvent || e.key === "Enter") {
        handler(this.input.value, "pending");
        this.input.value = "";
      }
    };

    this.submitTask.addEventListener("click", handleNewTask);
    this.input.addEventListener("keyup", handleNewTask);
  }

  bindDeleteCompletetask(handler) {
    this.deleteCompleteTask = handler;
  }

  bindFilterTask(handler) {
    this.filterContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("filter-btn")) {
        handler(e.target.dataset.filter);
        this.#applyActiveFilter();
      }
    });
  }
  bindUpdateOrderTask(handler) {
    this.updateOrderTasks = handler;
  }

  bindDeleteTask(handler) {
    this.deleteHandler = handler;
  }

  bindUpdateTask(handler) {
    this.updateHandler = handler;
  }

  render(tasks, filterType = "all") {
    this.taskList.innerHTML = "";
    this.filterType = filterType;
    if (tasks.length > 0) {
      const ul = document.createElement("ul");
      ul.classList.add("tasks-ul");
      tasks.forEach((element) => {
        const li = this.createTaskElement(element);
        ul.append(li);
      });

      const divFooter = this.createFooter(tasks.length);
      this.taskList.append(ul, divFooter);
    }
  }

  // Renderizar SOLO UNA tarea

  renderTasks(task) {
    let ul = this.taskList.querySelector(".tasks-ul");

    if (!ul) {
      ul = document.createElement("ul");
      ul.classList.add("tasks-ul");
      this.taskList.append(ul);
    }

    const li = this.createTaskElement(task);
    ul.append(li);

    this.updateTaskCount();
  }

  deleteTaskElement(id) {
    const li = document.querySelector(`[data-id="${id}"]`);

    if (li) {
      li.remove();
      this.updateTaskCount();
    }
  }

  deleteCompleteTasks(ids) {
    ids.forEach((id) => {
      this.deleteTaskElement(id);
    });
  }

  updateTaskCount() {
    const ul = this.taskList.querySelector(".tasks-ul");
    const total = ul ? ul.querySelectorAll("li").length : 0;

    let footer = this.taskList.querySelector(".task-footer");

    if (!footer) {
      footer = this.createFooter(total);
      this.taskList.append(footer);
    } else {
      const pFooter = footer.querySelector("p");
      pFooter.textContent = `${total} item${total > 1 ? "s" : ""} left`;
    }
  }

  createTaskElement(task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.classList.add("items");

    if (this.filterType === "all") {
      li.addEventListener("pointerdown", (e) => {
        li.classList.add("dragging");
        li.classList.add("no-select");
        let elementSibling = null;
        const umbral = 8;
        const initialY = e.clientY;
        let delta = 0;
        let isDragging = false;

        const handledMove = (e) => {
          delta = e.clientY - initialY;

          if (Math.abs(delta) > umbral) {
            e.preventDefault();
            li.style.transform = `translateY(${delta}px)`;
            li.style.borderTop = "1px solid gray";
            li.style.opacity = "0.8";
            isDragging = true;
            li.classList.add("no-select");
            const draggingElements = [
              ...document.querySelectorAll(".items:not(.dragging)"),
            ];
            elementSibling = draggingElements.find((ele) => {
              return (
                e.clientY <=
                ele.getBoundingClientRect().top +
                  ele.getBoundingClientRect().height / 2
              );
            });
          }
        };

        const handledMoveEnd = (e) => {
          document.removeEventListener("pointermove", handledMove);
          document.removeEventListener("pointerup", handledMoveEnd);

          li.classList.remove("dragging", "no-select");
          li.style.opacity = "";
          li.style.transform = "";
          li.style.borderTop = "";

          if (isDragging) {
            const ul = li.parentElement;
            if (!elementSibling) {
              ul.append(li);
            } else {
              ul.insertBefore(li, elementSibling);
            }
            this.saveTaskOrder();
            isDragging = false;
          }
        };

        document.addEventListener("pointermove", handledMove);
        document.addEventListener("pointerup", handledMoveEnd);
      });
    }

    const div = document.createElement("div");
    div.classList.add("check-list");

    const imgCheck = document.createElement("img");
    imgCheck.setAttribute("src", "images/icon-check.svg");
    imgCheck.setAttribute("alt", "icon check task");
    imgCheck.setAttribute("width", "13");
    imgCheck.setAttribute("height", "15");

    div.append(imgCheck);

    div.addEventListener("click", () => {
      let statu = task.statu === "pending" ? "completed" : "pending";
      this.updateHandler(task.id, statu);
    });

    const p = document.createElement("p");
    p.textContent = task.task;

    task.statu === "completed" ? p.classList.add("active") : "";

    const img = document.createElement("img");
    img.setAttribute("src", "images/icon-cross.svg");
    img.setAttribute("alt", "icon delete task");
    img.setAttribute("width", "13");
    img.setAttribute("height", "15");
    img.classList.add("delete");

    img.addEventListener("click", () => {
      this.deleteHandler(task.id);
    });

    li.append(div, p, img);
    this.#applyTaskStatus(li, task.statu);

    return li;
  }

  createFooter(total) {
    const divFooter = document.createElement("div");
    divFooter.classList.add("task-footer");

    const pFooter = document.createElement("p");
    pFooter.textContent = `${total} item${total > 1 ? "s" : ""} left`;

    const btnFooter = document.createElement("button");
    btnFooter.textContent = "Clear Complete";

    btnFooter.addEventListener("click", () => {
      this.deleteCompleteTask();
    });

    divFooter.append(pFooter, btnFooter);
    return divFooter;
  }
  updateTaskElementStatus(id, statu) {
    const li = document.querySelector(`[data-id="${id}"]`);
    if (!li) return;
    this.#applyTaskStatus(li, statu);
  }

  saveTaskOrder() {
    const items = document.querySelectorAll(".items");
    const newArray = [];
    for (let index = 0; index < items.length; index++) {
      const element = items[index].dataset.id;
      newArray.push(element);
    }
    this.updateOrderTasks(newArray);
  }

  #applyTaskStatus(li, statu) {
    const div = li.querySelector(".check-list");
    const p = li.querySelector("p");

    if (statu === "completed") {
      div.classList.add("active");
    } else {
      div.classList.remove("active");
    }
    if (statu === "completed") {
      p.classList.add("active");
    } else {
      p.classList.remove("active");
    }
  }
  #applyActiveFilter() {
    this.btnfilters.forEach((e) => {
      e.classList.remove("btnActive");
    });
    const btnActive = document.querySelector(
      `[data-filter="${this.filterType}"]`
    );
    btnActive.classList.add("btnActive");
  }
}
