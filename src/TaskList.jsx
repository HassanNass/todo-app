
function TaskList({ taskList }) {
	
	return (
		<ul className="to-do-list">
			{taskList.map((task) => (
				<li className="to-do-task"
					key={task.id}
				>{task.task}
				</li>
			))}
		</ul>
	)
}

export default TaskList
