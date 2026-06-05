import TaskItem from "./TaskItem"

function TaskList({ taskList, onDelete, onToggle }) {

	return (
		<ul className="to-do-list">
			{taskList.map((task) => (
				<TaskItem className="to-do-task"
						 key={task.id}
						 task={task}
						 onDelete={onDelete}
						 onToggle={onToggle}
				/>
			))}
		</ul>
	)
}

export default TaskList
