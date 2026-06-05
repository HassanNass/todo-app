
function TaskItem({ task, onDelete, onToggle }) {

	return (
		<div className="item-container">
			<input type="checkbox" 
				   onChange={() => onToggle(task.id)}
				   checked={task.isFinished}
			/>
			<p className={task.isFinished ? "task-text completed" : "task-text"}>{task.task}</p>
			<button className="btn-delete"
					onClick={() => onDelete(task.id)}
			>Delete
			</button>
		</div>
	)
}

export default TaskItem
