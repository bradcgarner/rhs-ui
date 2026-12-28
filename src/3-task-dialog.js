import { useState } from "react";
import {  } from "./0-colors";
import { correctInputType } from "conjunction-junction";
import { X } from "./0-icons";

export default function TaskDialog(props){

	const {
		optionsHash,
		t,
		i,
		saveTask,
		closeTask,
	} = props;

	const [newTask, setNewTask] = useState(t);

	const inputFormatOptions = {
		stringArraySignatures: [ // string is default. only need to populate if a string key contains a subset of another key type
		],
		numberSignatures: [
		],
		integerSignatures: [
			'id_date',
			'id_area',
			'id_job',
			'id_trade',
			'id_task_status',
		],
	};

	const updateTask = (v, k) => {
		const formattedValue = correctInputType(v, k, inputFormatOptions);
		const updatedTask = JSON.parse(JSON.stringify(newTask));
		updatedTask[k] = formattedValue;
		updatedTask.edited = true;
		setNewTask(updatedTask);
		console.log({v,k,formattedValue,updatedTask})
	};				

	return <div className='modal-screen'>
		<div className='modal-background'>
			
			<div className='modal-contents'>

				<label className='task-label'>
					Date
					<select className='task-select'
						value={newTask.id_date || ''}
						onChange={e=>updateTask(e.target.value, 'id_date')}>
							{optionsHash.dates}
					</select>
				</label>

				<label className='task-label'>
					Trade
					<select className='task-select'
						value={newTask.id_trade || ''}
						onChange={e=>updateTask(e.target.value, 'id_trade')}>
							{optionsHash.trades}
					</select>
				</label>

				<label className='task-label'>
					Job
					<select className='task-select'
						value={newTask.id_job || ''}
						onChange={e=>updateTask(e.target.value, 'id_job')}>
							{optionsHash.jobs}
					</select>
				</label>

				<label className='task-label'>
					Area
					<select className='task-select'
						value={newTask.id_area || ''}
						onChange={e=>updateTask(e.target.value, 'id_area')}>
							{optionsHash.areas}
					</select>
				</label>

				<label className='task-label'>
					Task
					<textarea className='task-textarea'
						value={newTask.task_desc || ''}
						onChange={e=>updateTask(e.target.value, 'task_desc')}
					/>
				</label>

				<label className='task-label'>
					Status
					<select className='task-select'
						value={newTask.id_task_status || ''}
						onChange={e=>updateTask(e.target.value, 'id_task_status')}>
							{optionsHash.statuses}
					</select>
				</label>

				<label className='task-label'>
					Notes
					<textarea className='task-textarea'
						value={newTask.task_notes || ''}
						onChange={e=>updateTask(e.target.value, 'task_notes')}
					/>
				</label>

				<div onClick={()=>saveTask(newTask, i)} className='main-button'>
					<p className='main-button-text'>SAVE</p>
				</div>

			</div>
			<div className='close-x' onClick={()=>closeTask()}>
				<X />
			</div>
		</div>
	</div>
}