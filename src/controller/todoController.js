import { TaskManager } from "../model/todoModel.js";
import { TaskView } from "../view/todoView.js";

export class TaskController {
  constructor() {
    this.taskManager = new TaskManager();
    this.view = new TaskView();

    this.currentFilter = "all";

    this.view.bindAddtask(this.handleAddTask);
    this.view.bindDeleteTask(this.handleDeleteTask);
    this.view.bindUpdateTask(this.handleUpdateTask);
    this.view.bindFilterTask(this.FilterCompleteTask);
    this.view.bindDeleteCompletetask(this.handleDeleteAllCompleted);
    this.view.bindUpdateOrderTask(this.updateOrder);
     this.view.setupEventListeners(this.toggleAndSaveTheme);

    this.showTasks();
    this.initialTheme();
    
  }

  updateOrder= (newOrder) =>{
      this.taskManager.newOrderTaks(newOrder);
  }

  handleAddTask = (description, statu) => {
    if (description && statu) {
      const newTask = this.taskManager.addTask(description, statu);
      this.view.renderTasks(newTask);
    }
  };

  handleDeleteTask = (id) => {
    const susses = this.taskManager.deleteTask(id);

    if (susses) {
      this.view.deleteTaskElement(id);
    }
  };

  handleDeleteAllCompleted = () =>{
      const tasks = this.taskManager.deleteCompletedTasks();
      
      if (tasks) {
         this.view.deleteCompleteTasks(tasks);
      }
     
  }

  handleUpdateTask = (id, statu) => {
    const susses = this.taskManager.changeTaskStatus(id, statu);
    if (susses) {

      if (this.currentFilter !== "all") {
        this.view.deleteTaskElement(id);
      }else{
        this.view.updateTaskElementStatus(id, statu);
      }
    }
  };

  FilterCompleteTask = (filter) => {
    let filteredTasks;
    switch (filter) {
      case "pending":
        filteredTasks = this.taskManager.getPendingTasks();
        this.currentFilter = filter
        break;
      case "completed":
        filteredTasks = this.taskManager.getCompletedTasks();
        this.currentFilter = filter
        break;
      default:
        filteredTasks = this.taskManager.getAllTasks();
        this.currentFilter = filter
    }
    this.view.render(filteredTasks,filter);
  };

  FilterPendingTask() {
    const filterTasks = this.taskManager.getPendingTasks();
  }

  showTasks() {
    const allTask = this.taskManager.getAllTasks();
    this.view.render(allTask);
  }
  initialTheme(){
     const theme = this.taskManager.getTheme();
     this.view.applyTheme(theme);
  }
   toggleAndSaveTheme = ()=>{
    
     let currentTheme = this.taskManager.getTheme();
     

     const newTheme = currentTheme === "light" ? "dark" : "light";

     const savedTheme= this.taskManager.saveTheme(newTheme);

     this.view.applyTheme(newTheme);

   }

}
