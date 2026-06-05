import TaskItem from "./TaskItem"

function TaskList({ taskList, onDelete }) {

	return (
		<ul className="to-do-list">
			{taskList.map((task) => (
				<TaskItem className="to-do-task"
						 key={task.id}
						 task={task}
						 onDelete={onDelete}
				/>
			))}
		</ul>
	)
}

export default TaskList
