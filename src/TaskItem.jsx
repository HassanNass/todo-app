
function TaskItem({ task, onDelete }) {

	return (
		<div className="item-container">
			<input type="checkbox" />
			<p className="task-text">{task.task}</p>
			<button className="btn-delete"
					onClick={() => onDelete(task.id)}
			>Delete
			</button>
		</div>
	)
}

export default TaskItem
