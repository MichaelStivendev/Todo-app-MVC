export class TaskManager {
  constructor() {
    this.task = JSON.parse(localStorage.getItem("tasks") || "[]");
     this.theme = localStorage.getItem("theme") || "light";
  }
  
  saveTheme(theme){
     localStorage.setItem("theme",theme);
     this.theme = theme;
  }
  getTheme(){
    return this.theme;
  }

  addTask(description, statu) {
    const newTAsk = new Task(description, statu);
    this.task.push(newTAsk);
    this.#saveLocalStorage("tasks", this.task);
    return newTAsk;
  }

  changeTaskStatus(id, newStatus) {
    const founndTask = this.task.find((task) => task.id === id);
    if (founndTask) {
      founndTask.statu = newStatus;
      this.#saveLocalStorage("tasks", this.task);

      return true;
    } else {
      console.log("tarea no encontrada");
      return false;
    }
  }

  deleteTask(id) {
    this.task = this.task.filter((element) => element.id != id);
    this.#saveLocalStorage("tasks", this.task);
    if (this.task) {
      return true;
    }
    return false;
  }
  
  deleteCompletedTasks() {
    const completedTasks = this.getCompletedTasks();
    const ids = completedTasks.map((id) => id.id);
    this.task = this.task.filter((element) => element.statu != "completed");
    this.#saveLocalStorage("tasks", this.task);
    return ids;
  }

  #saveLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  getAllTasks() {
    return this.task;
  }
  getCompletedTasks() {
    return this.task.filter((element) => element.statu === "completed");
  }

  getPendingTasks() {
    return this.task.filter((element) => element.statu === "pending");
  }

  newOrderTaks(newOrder) {
    const newArray = [];
    const newtask = [];

    for (let i = 0; i < this.task.length; i++) {
       newArray[this.task[i].id] = this.task[i];
    }
    for (let i = 0; i < newOrder.length; i++) {
        newtask[i] = newArray[newOrder[i]]; 
    }
    this.task = newtask;
    this.#saveLocalStorage("tasks",newtask);
  }
}

class Task {
  constructor(description, statu) {
    this.id = window.crypto.randomUUID();
    this.task = description;
    this.statu = statu;
  }
}
