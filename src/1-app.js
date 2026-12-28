import {useState, useEffect} from 'react';
import { calcScreenType } from 'browser-helpers';
import App2 from './2-app';
import Loading from './1-loading';
import { convertArrayToObject } from 'conjunction-junction/build/objects';

const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

function App() {

	const screenType = calcScreenType().type;

	// @@@@@@@@@@@ STATE @@@@@@@@@@@

	const [id_user] = useState(parseInt(localStorage.id_user, 10)); // update based on login

	const [hasLoaded, setHasLoaded] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	const [optionsHash, setOptionsHash] = useState({});
	const [areasHash, setAreasHash] = useState({});
	const [datesHash, setDatesHash] = useState({});
	const [jobsHash, setJobsHash] = useState({});
	const [schedPrefsHash, setSchedPrefsHash] = useState({});
	const [tradesHash, setTradesHash] = useState({});
	const [statusesHash, setStatusesHash] = useState({});
	const [tasks, setTasks] = useState([]);

	const formatData = c => {
		
		const areas     = Array.isArray(c.areas)     ? c.areas : [];
		const dates     = Array.isArray(c.dates)     ? c.dates : [];
		const jobs      = Array.isArray(c.jobs)      ? c.jobs : [];
		const schedPrefs= Array.isArray(c.schedPrefs)? c.schedPrefs : [];
		const statuses  = Array.isArray(c.statuses)  ? c.statuses : [];
		const newTasks  = Array.isArray(c.tasks)     ? c.tasks : [];
		const trades    = Array.isArray(c.trades)    ? c.trades : [];

		const newAreasHash    = convertArrayToObject(areas, 'id_area');
		const newDatesHash    = convertArrayToObject(dates, 'id_date');
		const newJobsHash     = convertArrayToObject(jobs, 'id_job');
		const newSchedPrefsHash=convertArrayToObject(schedPrefs, 'id_sched_pref');
		const newTradesHash   = convertArrayToObject(trades, 'id_trade');
		const newStatusesHash = convertArrayToObject(statuses, 'id_task_status');

		const newOptionsHash = {
			areas:      areas.map(     (a,i)=><option key={i} value={a.id_area}>{a.area_name}</option>),
			dates:      dates.map(     (a,i)=><option key={i} value={a.id_date}>{a.date_label}</option>),
			jobs:       jobs.map(      (a,i)=><option key={i} value={a.id_job}>{a.job_name}</option>),
			schedPrefs: schedPrefs.map((a,i)=><option key={i} value={a.id_sched_pref}>{a.sched_pref_name}</option>),
			statuses:   statuses.map(  (a,i)=><option key={i} value={a.id_status}>{a.task_status}</option>),
			trades:     trades.map(    (a,i)=><option key={i} value={a.id_trade}>{a.trade_name}</option>),
		};

		setOptionsHash(newOptionsHash);
		setTasks(newTasks);
		setAreasHash(newAreasHash);
		setDatesHash(newDatesHash);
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

	// @@@@@@@@@@@ RENDER @@@@@@@@@@@

  return hasLoaded ?
    <div className='g0'>
			<App2
				setIsLoading={setIsLoading}
				optionsHash={optionsHash}
				areasHash={areasHash}
				datesHash={datesHash}
				jobsHash={jobsHash}
				schedPrefsHash={schedPrefsHash}
				tradesHash={tradesHash}
				statusesHash={statusesHash}
				tasks={tasks}
			/>
			{
				isLoading ? <Loading/> : null
			}
    </div> : <Loading/>
}

export default App;
