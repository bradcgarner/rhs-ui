import { colorsHash } from "./0-colors";
import { correctInputType } from "conjunction-junction";

export default function TaskMenu(props){

	const {
		optionsHash,
		areasHash,
		setTaskFilter,
		taskFilter,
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

	const styleWeek= taskFilter.key === 'week' ? {color: colorsHash.dark} : {color: colorsHash.good3};
	const styleDate= taskFilter.key === 'id_date' ? {color: colorsHash.dark} : {color: colorsHash.good3};
  const styleJob= taskFilter.key === 'id_job' ? {color: colorsHash.dark} : {color: colorsHash.good3};
	const styleArea= taskFilter.key === 'id_area' ? {color: colorsHash.dark} : {color: colorsHash.good3};
	const styleTrade= taskFilter.key === 'id_trade' ? {color: colorsHash.dark} : {color: colorsHash.good3};

	const areaOptions = optionsHash.areas && Array.isArray(optionsHash.areas[`${taskFilter.id_job}`]) ? optionsHash.areas[`${taskFilter.id_job}`] : [];
	
	return <div className='menu-container'>
			
		<label className='task-label' style={{color: colorsHash.dark}}>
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
				style={styleWeek}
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
				style={styleDate}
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
				style={styleTrade}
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
				style={styleJob}
				onChange={e=>updateTaskFilter(e.target.value, 'id_job')}>
					{optionsHash.jobs}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateTaskFilter(null, 'id_area')} 
			style={styleArea}>
			Job / Area
			<select className='task-select'
				value={taskFilter.id_area || ''}
				style={styleArea}
				onChange={e=>updateTaskFilter(e.target.value, 'id_area')}>
					{areaOptions}
			</select>
		</label>

	</div>
}