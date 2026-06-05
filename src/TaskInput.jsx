import { useState } from 'react'

function TaskInput({ onAdd }) {
	const [task, setTask] = useState("");

	function handleTask(e) {
		setTask(e.target.value);
	}

	function handleAdd() {
		onAdd(task);
		setTask("");
	}

	return(
		<div className="input-container">
			<input type="text"
				   className="input-text"
				   value={task}
				   onChange={handleTask}
			/>
			<button className="btn-add"
					onClick={handleAdd}
			>Add
			</button>
		</div>
	)
}

export default TaskInput
