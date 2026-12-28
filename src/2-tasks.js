import {useState} from 'react';
import TaskActions from './3-tasks-actions';
import { colorsHash } from './0-colors';
import TaskDialog from './3-task-dialog';
import TaskMenu from './3-task-menu';

export default function Tasks(props) {
	const {
		optionsHash,
		areasHash,
		datesHash,
		weeksHash,
		jobsHash,
		tradesHash,
		statusesHash,
		tasks,
		editCount,
		archiveCount,
		saveTask,
		newTask,
		copyTask,
	} = props;

	const [rowHighlighted, setRowHighlighted] = useState(null);

	const highlightRow = i => {
		setRowHighlighted(i);
	};

	const [taskOpen, setTaskOpen] = useState(null);

	const closeTask = () => {
		setTaskOpen(null);
	};

	const editTask = i => {
		highlightRow(i);
		setTaskOpen(i);
	};

	const deleteTask = i => {
		if(tasks[i]){
			const thisTask = JSON.parse(JSON.stringify(tasks[i]));
			thisTask.archive = true;
			highlightRow(i);
			saveTask(thisTask, i);
		}
	};

	const _newTask = i => {
		// i is the index clicked upon
		const j = i + 1; // index to use for insertion
		// default behavior is to insert BEFORE, there is no option to insert after
		// we want to insdert after
		const thisTask = JSON.parse(JSON.stringify(tasks[i]));
		newTask(thisTask, j);
		highlightRow(j);
		setTaskOpen(j);
	};

	const _copyTask = i => {
		// i is the index clicked upon
		const j = i + 1; // index to use for insertion
		// default behavior is to insert BEFORE, there is no option to insert after
		// we want to insdert after
		const thisTask = JSON.parse(JSON.stringify(tasks[i]));
		copyTask(thisTask, j);
		highlightRow(j);
		setTaskOpen(j);
	};

	const _saveTask = (t, i) => {
		highlightRow(i);
		setTaskOpen(null);
		saveTask(t, i);
	};

	const [taskFilter, setTaskFilter] = useState({
		key: 'week',
		week: '2027-01',
		done: 2, // 1 = done, 2+ not done
		id_date: 33,
		id_job: 1,
		id_area: 22,
		id_trade: 7,
	});

	const getAreaAllThisJob = () => {
		if(taskFilter.key !== 'id_area'){
			return 0;
		}
		const areaHashThisJob = areasHash[`${taskFilter.id_job}`] || {};
		let areaAllThisJob = 0;
		for(let id_area in areaHashThisJob){
			const thisArea = areaHashThisJob[`${id_area}`] || {} ;
			if(thisArea.area_name === 'All'){
				areaAllThisJob = thisArea.id_area;
			}
		}
		return areaAllThisJob;
	};

	const areaAllThisJob = getAreaAllThisJob();

	const getDatesThisWeek = () => {
		if(taskFilter.key !== 'week'){
			return {};
		}
		const datesThisWeek = Array.isArray(weeksHash[`${taskFilter.week}`]) ? weeksHash[`${taskFilter.week}`] : [];
		const datesHashThisWeek = {};
		datesThisWeek.forEach(id_date=>{
			datesHashThisWeek[`${id_date}`] = true;
		});
		return datesHashThisWeek;
	};

	const datesHashThisWeek = getDatesThisWeek();

	return <div className='schedule-container'>
		<TaskMenu 
			optionsHash={optionsHash}
			areasHash={areasHash}
			taskFilter={taskFilter}
			setTaskFilter={setTaskFilter}
		/>
		<div className='tasks-header'>
			<p className='task-counter'>Edited: <span style={{color: editCount === 0 ? 'inherit' : 'red'}}>{editCount}</span></p>
			<p className='task-counter'>Deleted: <span style={{color: archiveCount === 0 ? 'inherit' : 'red'}}>{archiveCount}</span></p>
		</div>
		<div className='table-container'>
			<table>
				<thead>
					<tr>
						<th>Date</th>
						<th>Trade</th>
						<th>Job</th>
						<th>Area</th>
						<th>Task</th>
						<th>Status</th>
						<th>Notes</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{
						tasks.map((t,i)=>{

							const showDone = t.id_task_status >= taskFilter.done;
							if(!showDone){
								return null;
							}
							const areaShowKey = 
								taskFilter.id_area === areaAllThisJob && t.id_job   === taskFilter.id_job ? true : // All is selected (limit to job)
								t.id_area === areaAllThisJob ? true : // Selected area is All
								t.id_area === taskFilter.id_area ? true :  // This area is selected
								false ;

							const showKey =
								taskFilter.key === 'id_date'  && t.id_date  === taskFilter.id_date  ? true :
								taskFilter.key === 'id_job'   && t.id_job   === taskFilter.id_job   ? true :
								taskFilter.key === 'id_trade' && t.id_trade === taskFilter.id_trade ? true :
								taskFilter.key === 'id_area'  && areaShowKey  ? true :
								taskFilter.key === 'week'     && datesHashThisWeek[`${t.id_date}`] ? true :
								false ;

							if(!showKey){
								return null;
							}
							const theDate = datesHash[`${t.id_date}`] ? datesHash[`${t.id_date}`].date_label : '?'
							const theTrade = tradesHash[`${t.id_trade}`] ? tradesHash[`${t.id_trade}`].trade_name : '?'
							const theJob = jobsHash[`${t.id_job}`] ? jobsHash[`${t.id_job}`].job_name : '?'
							const areaHashThisJob = areasHash[`${t.id_job}`] || {};
							const thisArea = areaHashThisJob[`${t.id_area}`] || {};
							const theArea = thisArea.area_name || '?';
							const theStatus = statusesHash[`${t.id_task_status}`] ? statusesHash[`${t.id_task_status}`].task_status : '?'
							const rowStyle = {color:colorsHash.dark};
							if(rowHighlighted === i){
								rowStyle.backgroundColor = colorsHash.good2;
							}
							if(t.edited){
								rowStyle.color = colorsHash.good6;
							}
							if(t.archive){
								rowStyle.color = colorsHash.bad3;
							}
							return <tr key={i} style={rowStyle} onClick={()=>highlightRow(i)}>
								<td>{theDate}</td>
								<td>{theTrade}</td>
								<td>{theJob}</td>
								<td>{theArea}</td>
								<td>{t.task_desc}</td>
								<td>{theStatus}</td>
								<td>{t.task_notes}</td>
								<td>
									<TaskActions
										i={i}
										editTask={editTask}
										deleteTask={deleteTask}
										newTask={_newTask}
										copyTask={_copyTask}
									/>
								</td>
							</tr>
						})
					}
				</tbody>
			</table>
		</div>
		{
			tasks[taskOpen] ?
			<TaskDialog 
				optionsHash={optionsHash}
				datesHash={datesHash}
				t={tasks[taskOpen] || {}}
				i={taskOpen}
				closeTask={closeTask}
				saveTask={_saveTask}
			/> : null 
		}
	</div>
}