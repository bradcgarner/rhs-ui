import { colorsHash } from "./0-colors";
import { Copy, Edit, Plus, Trash } from "./0-icons";

export default function TaskActions(props){

	const {
		i,
		editTask,
		deleteTask,
		newTask,
		copyTask,
	} = props;

	return <div className='task-icons'>
		<div className='task-icon'onClick={()=>editTask(i)}>
			<Edit />
		</div>
		<div className='task-icon' onClick={()=>deleteTask(i)} style={{color:colorsHash.bad4}}>
			<Trash />
		</div>
		<div className='task-icon'onClick={()=>newTask(i)}>
			<Plus />
		</div>
		<div className='task-icon'onClick={()=>copyTask(i)}>
			<Copy />
		</div>
	</div>
}