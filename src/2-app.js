import {useState, useEffect} from 'react';
import { scrollToTop } from 'browser-helpers';

const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

function App2(props) {

	// const {
	// } = props;

	// @@@@@@@@@@@ STATE @@@@@@@@@@@

	const [hasLoaded, setHasLoaded] = useState(false);

	const [mode, _setMode] = useState('menu');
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
		<h1>Nothing To Load</h1>
}

export default App2;