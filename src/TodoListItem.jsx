export default function TodoListItem({todo, onCompleteClicked, onDeleteClicked}){
	return(
		<div>
			<h3>{todo.text}</h3>
			{todo.isCompleted && <p>Complete!</p>}
			{todo.isCompleted
				?<button onClick={() => onDeleteClicked(todo.text)}>Delete item</button>
				:<button onClick={() => onCompleteClicked(todo.text)}>Mark as Completed</button>}
		</div>
	)
}