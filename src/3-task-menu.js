import { useState } from "react";
import { colorsHash } from "./0-colors";
import { correctInputType } from "conjunction-junction";

export default function TaskMenu(props){

	const {
		optionsHash,
	} = props;


	const inputFormatOptions = {
		integerSignatures: [
			'id_date',
			'id_area',
			'id_job',
			'id_trade',
			'id_task_status',
			'prior',
		],
	};

	const [menuState, setMenuState] = useState({
		key: 'week',
		week: '2027-01',
		prior: 2,
		id_date: 33,
		id_job: 1,
		id_area: 4,
		id_trade: 7,
	});

	const updateMenu = (v ,k) => {
		const newMenuState = JSON.parse(JSON.stringify(menuState));
		if(!!k){
			newMenuState.key = k;
			if(!!v){
				const newV = correctInputType(v, k, inputFormatOptions)
				newMenuState[k] = newV;
			}
		}
		setMenuState(newMenuState);
	};

	const styleWeek= menuState.key === 'week' ? {color: colorsHash.dark} : {color: colorsHash.good3};
	const styleDate= menuState.key === 'id_date' ? {color: colorsHash.dark} : {color: colorsHash.good3};
  const styleJob= menuState.key === 'id_job' ? {color: colorsHash.dark} : {color: colorsHash.good3};
	const styleArea= menuState.key === 'id_area' ? {color: colorsHash.dark} : {color: colorsHash.good3};
	const styleTrade= menuState.key === 'id_trade' ? {color: colorsHash.dark} : {color: colorsHash.good3};

	return <div className='menu-container'>
			
		<label className='task-label' style={{color: colorsHash.dark}}>
			Prior
			<select className='task-select'
				value={menuState.prior || ''}
				style={{color: colorsHash.dark}}
				onChange={e=>updateMenu(e.target.value, 'prior')}>
					{optionsHash.prior}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateMenu('week')} 
			style={styleWeek}>
			Week
			<select className='task-select'
				value={menuState.week || ''}
				style={styleWeek}
				onChange={e=>updateMenu(e.target.value, 'week')}>
					{optionsHash.weeks}
			</select>
		</label>
	
		<label className='task-label' 
			onClick={()=>updateMenu('id_date')} 
			style={styleDate}>
			Date
			<select className='task-select'
				value={menuState.id_date || ''}
				style={styleDate}
				onChange={e=>updateMenu(e.target.value, 'id_date')}>
					{optionsHash.dates}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateMenu('id_job')} 
			style={styleJob}>
			Job
			<select className='task-select'
				value={menuState.id_job || ''}
				style={styleJob}
				onChange={e=>updateMenu(e.target.value, 'id_job')}>
					{optionsHash.jobs}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateMenu('id_area')} 
			style={styleArea}>
			Job / Area
			<select className='task-select'
				value={menuState.id_area || ''}
				style={styleArea}
				onChange={e=>updateMenu(e.target.value, 'id_area')}>
					{optionsHash.areas}
			</select>
		</label>

		<label className='task-label' 
			onClick={()=>updateMenu('id_trade')} 
			style={styleTrade}>
			Trade
			<select className='task-select'
				value={menuState.id_trade || ''}
				style={styleTrade}
				onChange={e=>updateMenu(e.target.value, 'id_trade')}>
					{optionsHash.trades}
			</select>
		</label>

	</div>
}