// todos-mobx.js
import { makeAutoObservable } from "mobx";

class TodoStore {
  completedTodos = [
	{ text: "Take out the garbage", isCompleted: true },
	{ text: "Make dinner", isCompleted: true },
  ];
  inCompletedTodos = [
	{ text: "Paint the house", isCompleted: false },
	{ text: "Go to the supermarket", isCompleted: false },
  ];

  constructor() {
	makeAutoObservable(this);
  }

  markTodoAsCompleted(text) {
	const todo = this.inCompletedTodos.find(t => t.text === text);
	if (todo) {
	  this.inCompletedTodos = this.inCompletedTodos.filter(t => t.text !== text);
	  this.completedTodos.push({ ...todo, isCompleted: true });
	}
  }

  deleteTodo(text) {
	this.completedTodos = this.completedTodos.filter(t => t.text !== text);
  }

  createTodo(text) {
	this.inCompletedTodos.push({ text, isCompleted: false });
  }
}

// Create and export a singleton store
const todoStore = new TodoStore();
export default todoStore;
