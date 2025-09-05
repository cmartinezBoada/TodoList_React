export default function TodoListItem({todo, onCompleteClicked, onDeleteClicked}){
	return(
		<div>
			{/* Return the task text then if the task is completed display Completed!, finally display deleted item if the task is completed or Mark as completed if not*/}
			<h3>{todo.text}</h3>
			{todo.isCompleted && <p>Complete!</p>}
			{todo.isCompleted
				?<button onClick={() => onDeleteClicked(todo.text)}>Delete item</button>
				:<button onClick={() => onCompleteClicked(todo.text)}>Mark as Completed</button>}
		</div>
	)
}