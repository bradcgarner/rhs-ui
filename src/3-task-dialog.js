import { useState } from "react";
import {  } from "./0-colors";
import { correctInputType } from "conjunction-junction";
import { X } from "./0-icons";
import { leadingZero } from "conjunction-junction/build/date-time";

export default function TaskDialog(props){

	const {
		optionsHash,
		datesHash,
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
		const t = updatedTask;
		const d = datesHash[`${t.id_date}`] || {};
		updatedTask.task_sort = `${d.date_y}-${leadingZero(d.date_m)}-${leadingZero(d.date_d)}-${leadingZero(t.id_job,3)}-${leadingZero(t.id_trade,3)}-${leadingZero(t.id_area)}`;
		setNewTask(updatedTask);
	};		
	
	const areaOptions = optionsHash.areas && Array.isArray(optionsHash.areas[`${t.id_job}`]) ? optionsHash.areas[`${t.id_job}`] : [];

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
							{areaOptions}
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

				{/* <p>{newTask.task_sort}</p> */}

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