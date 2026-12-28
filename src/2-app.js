import {useState, useEffect} from 'react';
import { scrollToTop } from 'browser-helpers';
import Tasks from './3-tasks';

const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

export default function App2(props) {

	const {
		setIsLoading,
		optionsHash,
		areasHash,
		datesHash,
		jobsHash,
		schedPrefsHash,
		tradesHash,
		statusesHash,
		tasks,
	} = props;

	// @@@@@@@@@@@ STATE @@@@@@@@@@@

	const [hasLoaded, setHasLoaded] = useState(false);

	const [mode, _setMode] = useState('tasks');
	const [modePrior, setModePrior] = useState();

	const setMode = m => {
		setModePrior(mode);
		_setMode(m);
	};

	// @@@@@@@@@@@@@@@@@ GENERAL @@@@@@@@@@@@@@@@@@@@

	const goToMainMenu = () => {
		scrollToTop();
		setMode('menu');
	};

	// @@@@@@@@@@@ MISC @@@@@@@@@@@


	// @@@@@@@@@@@ RENDER HELPERS @@@@@@@@@@@



	// @@@@@@@@@@@ PRE-LOAD @@@@@@@@@@@


	useEffect(()=>{
		if(!hasLoaded){
			setHasLoaded(true);
		}
	}, [hasLoaded]);

	// @@@@@@@@@@@ RENDER @@@@@@@@@@@

  return mode === 'menu' ?
		<p>Menu</p>:
		mode === 'tasks' ?
		<Tasks
			optionsHash={optionsHash}
			areasHash={areasHash}
			datesHash={datesHash}
			jobsHash={jobsHash}
			tradesHash={tradesHash}
			statusesHash={statusesHash}
			tasks={tasks}
		/>:
		<h1>Nothing To Load</h1>
}