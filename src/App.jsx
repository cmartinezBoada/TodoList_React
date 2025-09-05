import { useState } from 'react';
import TodoList from './TodoList';
import './App.css';

function App() {
  {/* To re-render when setCompletedTools will be called */}
  const [completedTodos, setCompletedTodos] = useState([
    { text: 'Take out the garbage', isCompleted: true },
    { text: 'Make dinner', isCompleted: true }
  ]);
  {/* To re-render when setInCompletedTools will be called */}
  const [inCompletedTodos, setInCompletedTodos] = useState([
    { text: 'Paint the house', isCompleted: false },
    { text: 'Go to the supermarket', isCompleted: false }
  ]);

  {/* Function is going to filter the task to not be incompleted and then pass the task to completed*/}
  function markTodoAsCompleted(text) {
    console.log("texto de markTodoAsCompleted="+text);
    setInCompletedTodos(inCompletedTodos.filter(t => t.text !== text));
    setCompletedTodos([...completedTodos, { ...inCompletedTodos.find(t => t.text === text), isCompleted: true }]);
  }
  {/* Function sets the new list without the task you have passed*/}
  function deleteTodo(text) {
    setCompletedTodos(completedTodos.filter(t => t.text !== text));
  }
  {/* Function adds the new task*/}
  function createTodo(text) {
    setInCompletedTodos([...inCompletedTodos, { text, isCompleted: false }]);
  }

  return (
    <>
      <TodoList
        completedTodos={completedTodos}
        inCompletedTodos={inCompletedTodos}
        onCompletedClicked={markTodoAsCompleted}
        onDeleteClicked={deleteTodo}
        onCreateClicked={createTodo}
      />
    </>
  );
}

export default App;
