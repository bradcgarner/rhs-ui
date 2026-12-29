import { colorsHash } from "./0-colors";
import { Copy, Edit, Plus, Trash } from "./0-icons";

export default function TaskActions(props){

	const {
		i,
		editTask,
		deleteTask,
		newTask,
		copyTask,
		rowHighlighted,
	} = props;

	return <div className='task-icons'>
		<div className='task-icon' onClick={()=>editTask(i)} style={{opacity: rowHighlighted === i ? 1 : 0.5}}>
			<Edit />
		</div>
		<div className='task-icon' onClick={()=>deleteTask(i)} style={{opacity: rowHighlighted === i ? 1 : 0.5, color:colorsHash.bad4}}>
			<Trash />
		</div>
		<div className='task-icon' onClick={()=>newTask(i)} style={{opacity: rowHighlighted === i ? 1 : 0.5}}>
			<Plus />
		</div>
		<div className='task-icon' onClick={()=>copyTask(i)} style={{opacity: rowHighlighted === i ? 1 : 0.5}}>
			<Copy />
		</div>
	</div>
}