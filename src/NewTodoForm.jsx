import {useState} from "react"
export default function NewTodoForm({onCreateClicked}){
	const [inputText, setInputText]=useState();
	console.log({
	  inputText,
	  hasOnCreateClicked: typeof onCreateClicked === "function"
	});

	return(
		<div>
			<input type="text"
				value={inputText}
				onChange={e => setInputText(e.target.value)}/>
			<button onClick={()=> {
				onCreateClicked(inputText);
				setInputText('');
			}}>Create Todo</button>
		</div>
	)
}