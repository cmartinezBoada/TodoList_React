import { useState } from 'react';
import TodoList from './TodoList';
import './App.css';

function App() {
  const [completedTodos, setCompletedTodos] = useState([
    { text: 'Take out the garbage', isCompleted: true },
    { text: 'Make dinner', isCompleted: true }
  ]);

  const [inCompletedTodos, setInCompletedTodos] = useState([
    { text: 'Paint the house', isCompleted: false },
    { text: 'Go to the supermarket', isCompleted: false }
  ]);

  function markTodoAsCompleted(text) {
    setInCompletedTodos(inCompletedTodos.filter(t => t.text !== text));
    setCompletedTodos([...completedTodos, { ...inCompletedTodos.find(t => t.text === text), isCompleted: true }]);
  }

  function deleteTodo(text) {
    setCompletedTodos(completedTodos.filter(t => t.text !== text));
  }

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
