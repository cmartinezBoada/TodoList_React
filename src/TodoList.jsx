import TodoListItem from "./TodoListItem";
import NewTodoForm from "./NewTodoForm";

export default function TodoList({ completedTodos, inCompletedTodos, onDeleteClicked, onCompletedClicked, onCreateClicked }) {
  return (
	<div>
	  <h1>My Todos</h1>
	  <NewTodoForm onCreateClicked={onCreateClicked} />

	  <h3>Complete:</h3>
	  {completedTodos.map((todo, index) => (
		<TodoListItem todo={todo} key={index} onDeleteClicked={onDeleteClicked} />
	  ))}

	  <h3>Incomplete:</h3>
	  {inCompletedTodos.map((todo, index) => (
		<TodoListItem todo={todo} key={index} onCompleteClicked={onCompletedClicked} />
	  ))}
	</div>
  );
}
