import { colorsHash } from "./0-colors";
import { correctInputType } from "conjunction-junction";

export default function TaskMenu(props){

	const {
		optionsHash,
		areasHash,
		setTaskFilter,
		taskFilter,
		editCount,
		archiveCount,
		saveAllTasks,
	} = props;

	const inputFormatOptions = {
		integerSignatures: [
			'id_date',
			'id_area',
			'id_job',
			'id_trade',
			'id_task_status',
			'done',
		],
	};

	const updateTaskFilter = (v ,k) => {
		const newTaskFilter = JSON.parse(JSON.stringify(taskFilter));
		if(!!k){
			if(k !== 'done'){
				newTaskFilter.key = k;
			}
			if(!!v){
				const newV = correctInputType(v, k, inputFormatOptions)
				newTaskFilter[k] = newV;
			}
			if(k==='id_job'){
				const areaHashThisJob = areasHash[`${newTaskFilter.id_job}`] || {};
				const possibleAreaIds = Object.keys(areaHashThisJob).sort();
				newTaskFilter.id_area = possibleAreaIds[0] || '';
			}
		}
		setTaskFilter(newTaskFilter);
	};

	const styleBold = {color: colorsHash.dark};
	const styleWeak = {color: colorsHash.good3};
	const styleHidden = {color: 'white'};

	const styleWeek = taskFilter.key === 'week' ? styleBold : styleWeak;
	const styleDate = taskFilter.key === 'id_date' ? styleBold : styleWeak;
  const styleJob  = taskFilter.key === 'id_job' ? styleBold : styleWeak;
	const styleArea = taskFilter.key === 'id_area' ? styleBold : styleWeak;
	const styleTrade= taskFilter.key === 'id_trade' ? styleBold : styleWeak;

	const styleWeek2 = taskFilter.key === 'week' ? styleBold : styleHidden;
	const styleDate2 = taskFilter.key === 'id_date' ? styleBold : styleHidden;
  const styleJob2  = taskFilter.key === 'id_job' ? styleBold : styleHidden;
	const styleArea2 = taskFilter.key === 'id_area' ? styleBold : styleHidden;
	const styleTrade2= taskFilter.key === 'id_trade' ? styleBold : styleHidden;

	const styleEdit = editCount === 0 ? styleBold : {color: colorsHash.bad4};
	const styleArchive = archiveCount === 0 ? styleBold : {color: colorsHash.bad4};

	const areaOptions = optionsHash.areas && Array.isArray(optionsHash.areas[`${taskFilter.id_job}`]) ? optionsHash.areas[`${taskFilter.id_job}`] : [];

	return <div className='menu-container'>
			
		<label className='task-label' style={styleBold}>
			Status
			<select className='task-select'
				value={taskFilter.done || ''}
				style={{color: colorsHash.dark}}
				onChange={e=>updateTaskFilter(e.target.value, 'done')}>
					{optionsHash.done}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateTaskFilter(null, 'week')} 
			style={styleWeek}>
			Week
			<select className='task-select'
				value={taskFilter.week || ''}
				style={styleWeek2}
				onChange={e=>updateTaskFilter(e.target.value, 'week')}>
					{optionsHash.weeks}
			</select>
		</label>
	
		<label className='task-label' 
			onClick={()=>updateTaskFilter(null, 'id_date')} 
			style={styleDate}>
			Date
			<select className='task-select'
				value={taskFilter.id_date || ''}
				style={styleDate2}
				onChange={e=>updateTaskFilter(e.target.value, 'id_date')}>
					{optionsHash.dates}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateTaskFilter(null, 'id_trade')} 
			style={styleTrade}>
			Trade
			<select className='task-select'
				value={taskFilter.id_trade || ''}
				style={styleTrade2}
				onChange={e=>updateTaskFilter(e.target.value, 'id_trade')}>
					{optionsHash.trades}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateTaskFilter(null, 'id_job')} 
			style={styleJob}>
			Job
			<select className='task-select'
				value={taskFilter.id_job || ''}
				style={styleJob2}
				onChange={e=>updateTaskFilter(e.target.value, 'id_job')}>
					{optionsHash.jobs}
			</select>
		</label>

		{
			taskFilter.key === 'id_job' || taskFilter.key === 'id_area' ?
				<label className='task-label' 
					onClick={()=>updateTaskFilter(null, 'id_area')} 
					style={styleArea}>
					Job / Area
					<select className='task-select'
						value={taskFilter.id_area || ''}
						style={styleArea2}
						onChange={e=>updateTaskFilter(e.target.value, 'id_area')}>
							{areaOptions}
					</select>
				</label> : null 
			}

		<label className='task-label' 
			style={styleEdit}>
			Edited
			<input className='task-select'
				value={editCount || 0}
				style={styleEdit}
				readOnly/>
		</label>

		<label className='task-label' 
			style={styleArchive}>
			Deleted
			<input className='task-select'
				value={archiveCount || 0}
				style={styleArchive}
				readOnly/>
		</label>

		<div onClick={()=>saveAllTasks()} className='main-button'>
			<p className='main-button-text'>SAVE</p>
		</div>

	</div>
}