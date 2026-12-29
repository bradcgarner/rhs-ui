import {useState, useEffect} from 'react';
import Tasks from './2-tasks';
import Loading from './1-loading';
import { convertArrayToObject, immutableArrayInsert } from 'conjunction-junction/build/objects';

const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

function App() {

	// @@@@@@@@@@@ STATE @@@@@@@@@@@

	// const [id_user] = useState(parseInt(localStorage.id_user, 10)); // update based on login

	const [hasLoaded, setHasLoaded] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [mode, _setMode] = useState('tasks');

	const [optionsHash, setOptionsHash] = useState({});
	const [areasHash, setAreasHash] = useState({});
	const [datesHash, setDatesHash] = useState({});
	const [weeksHash, setWeeksHash] = useState({});
	const [jobsHash, setJobsHash] = useState({});
	const [schedPrefsHash, setSchedPrefsHash] = useState({});
	const [tradesHash, setTradesHash] = useState({});
	const [statusesHash, setStatusesHash] = useState({});
	const [tasks, setTasks] = useState([]);
	const [editCount, setEditCount] = useState(0);
	const [archiveCount, setArchiveCount] = useState(0);

	const formatData = c => {
		
		const dates     = Array.isArray(c.dates)     ? c.dates : [];
		const jobs      = Array.isArray(c.jobs)      ? c.jobs : [];
		const schedPrefs= Array.isArray(c.schedPrefs)? c.schedPrefs : [];
		const statuses  = Array.isArray(c.statuses)  ? c.statuses : [];
		const newTasks  = Array.isArray(c.tasks)     ? c.tasks : [];
		const trades    = Array.isArray(c.trades)    ? c.trades : [];

		const newDatesHash    = convertArrayToObject(dates, 'id_date');
		const newJobsHash     = convertArrayToObject(jobs, 'id_job');
		const newSchedPrefsHash=convertArrayToObject(schedPrefs, 'id_sched_pref');
		const newTradesHash   = convertArrayToObject(trades, 'id_trade');
		const newStatusesHash = convertArrayToObject(statuses, 'id_task_status');

		const newAreasHash = c.areasHash || {};
		const newWeeksHash = c.weeksHash || {};

		const weeksKeys = Object.keys(newWeeksHash).sort();

		const newOptionsHash = {
			dates:      dates.map(     (a,i)=><option key={i} value={a.id_date}>{a.date_label}</option>),
			jobs:       jobs.map(      (a,i)=><option key={i} value={a.id_job}>{a.job_name}</option>),
			schedPrefs: schedPrefs.map((a,i)=><option key={i} value={a.id_sched_pref}>{a.sched_pref_name}</option>),
			statuses:   statuses.map(  (a,i)=><option key={i} value={a.id_task_status}>{a.task_status}</option>),
			trades:     trades.map(    (a,i)=><option key={i} value={a.id_trade}>{a.trade_name}</option>),
		};

		newOptionsHash.weeks = weeksKeys.map((a,i)=>{
			const theWeek = newWeeksHash[a] || {};
			const dateIndices = Array.isArray(theWeek) ? theWeek : [];
			const firstDate = newDatesHash[`${dateIndices[0]}`] || {};
			const firstDateLabel = firstDate.date_label || '?';
			const theLabel = `${a} (${firstDateLabel})`;
			return <option key={i} value={a}>{theLabel}</option>
		});

		newOptionsHash.areas = {};
		for(let id_job in newAreasHash){
			const areasThisJob = newAreasHash[`${id_job}`] || {} ;
			newOptionsHash.areas[`${id_job}`] = [];
			for(let id_area in areasThisJob){
				const thisArea = areasThisJob[`${id_area}`] || {} ;
				newOptionsHash.areas[`${id_job}`].push(<option key={thisArea.id_area} value={thisArea.id_area}>{thisArea.area_name}</option>);
			}
			newOptionsHash.areas[`${id_job}`].unshift(<option key='x' value={-1}>SELECT AN AREA</option>)
		}

		newOptionsHash.done = [
			<option key={0} value={1}>SHOW COMPLETED</option>, // done status is 1
			<option key={1} value={2}>SHOW CURRENT ONLY</option>, // not done is 2 and higher
		];

		newOptionsHash.dates.unshift(<option key='x' value={-1}>SELECT A DATE</option>)
		newOptionsHash.weeks.unshift(<option key='x' value={-1}>SELECT A WEEK</option>)
		newOptionsHash.jobs.unshift(<option key='x' value={-1}>SELECT A JOB</option>)
		newOptionsHash.schedPrefs.unshift(<option key='x' value={-1}>SELECT A PREFERENCE</option>)
		newOptionsHash.statuses.unshift(<option key='x' value={-1}>SELECT A STATUS</option>)
		newOptionsHash.trades.unshift(<option key='x' value={-1}>SELECT A TRADE</option>)

		setOptionsHash(newOptionsHash);
		setTasks(newTasks);
		setAreasHash(newAreasHash);
		setDatesHash(newDatesHash);
		setWeeksHash(newWeeksHash);
		setJobsHash(newJobsHash);
		setSchedPrefsHash(newSchedPrefsHash);
		setTradesHash(newTradesHash);
		setStatusesHash(newStatusesHash);

	};

	useEffect(()=>{
		if(!hasLoaded){
			const init = {
				method: 'GET',
				headers: {Authorization: `Bearer ${localStorage.authToken}`},
			};
			fetch(`${REACT_APP_API_URL}api/general/get-data`, init)
				.then(res=>{
					return res.json();
				})
				.then(content=>{
					formatData(content);
					setHasLoaded(true);
					setIsLoading(false);
				})
				.catch(err=>{
					console.error(err);
				});
		}
	// eslint-disable-next-line
	}, [hasLoaded]);

	// @@@@@@@@@@@ RUN APP @@@@@@@@@@@

	const saveTask = (t, i) => {
		const newTasks = JSON.parse(JSON.stringify(tasks));
		newTasks[i] = t;
		setTasks(newTasks);
		let newEditCount = 0;
		let newArchiveCount = 0;
		newTasks.forEach(t=>{
			if(t.edited){newEditCount++}
			if(t.archive){newArchiveCount++}
		});
		setEditCount(newEditCount);
		setArchiveCount(newArchiveCount);
	};

	const newTask = (t, i) => {
		const theNewTask = {
			id_date: t.id_date || null,
			id_job: t.id_job || null,
			id_task_status: 2,
			edited: true,
		};
		const newTasks = JSON.parse(JSON.stringify(tasks));
		const newTasks2 = immutableArrayInsert(i,newTasks,theNewTask,false);
		setTasks(newTasks2);
	};

	const copyTask = (t, i) => {
		const theNewTask = JSON.parse(JSON.stringify(t));
		theNewTask.edited = true;
		const newTasks = JSON.parse(JSON.stringify(tasks));
		const newTasks2 = immutableArrayInsert(i,newTasks,theNewTask,false);
		setTasks(newTasks2);
	};

	const saveAllTasks = () => {
		console.log('save all tasks');
	};

	// @@@@@@@@@@@ RENDER @@@@@@@@@@@

  return hasLoaded ?
    <div className='g0'>
			{
				mode === 'menu' ?
				<p>Menu</p>:
				mode === 'tasks' ?
				<Tasks
					optionsHash={optionsHash}
					areasHash={areasHash}
					datesHash={datesHash}
					weeksHash={weeksHash}
					jobsHash={jobsHash}
					tradesHash={tradesHash}
					statusesHash={statusesHash}
					tasks={tasks}
					editCount={editCount}
					archiveCount={archiveCount}
					saveTask={saveTask}
					newTask={newTask}
					copyTask={copyTask}
					saveAllTasks={saveAllTasks}
				/>:
				<h1>Nothing To Load</h1>
			}
			{
				isLoading ? <Loading/> : null
			}
    </div> : <Loading/>
}

export default App;
