import { useEffect, useState } from "react";
import App from "./1-app";
import './0-app.css';
import Loading from "./1-loading";
import { colorsHash } from "./0-colors";

const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

export default function Auth(props) {

	const [user, setUser] = useState({});
	const [loginMode, setLoginMode] = useState('login');
	const [hasLoaded, setHasLoaded] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const handleUserChange = (k,v) => {
		const newA = {...user};
		newA[k] = v;
		setUser(newA);
	};

	const resetPw = () => {
		setIsLoading(true);
		const init = {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(user),
		};
		fetch(`${REACT_APP_API_URL}api/auth/pw-reset`, init)
			.then(res=>{
				return res.json();
			})
			.then(r=>{
				// console.log(r);
				setIsLoading(false);
			})
			.catch(err=>{
				console.error(err);
			});
	};

	const logIn = () => {
		setIsLoading(true);
		const init = {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(user),
		};
		fetch(`${REACT_APP_API_URL}api/auth/login`, init)
			.then(res=>{
				return res.json();
			})
			.then(r=>{
				// console.log(r);
				setIsLoading(false);
				const authToken = typeof r.authToken === 'string' ? r.authToken : null ;
				if(authToken){
					localStorage.setItem('authToken', authToken);
					localStorage.setItem('id_user', r.id_user);
					setLoginMode('done')
				} else {
					console.error('no auth token returned');
				}
			})
			.catch(err=>{
				console.error(err);
			});
	};

useEffect(()=> {
	if(!hasLoaded){
	 setHasLoaded(true);
	 setIsLoading(true);
	 const authToken = localStorage.authToken;
		const init = {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({authToken}),
		};
		fetch(`${REACT_APP_API_URL}api/auth/relogin`, init)
			.then(res=>{
				return res.json();
			})
			.then(r=>{
				// console.log(r);
				const newAuthToken = typeof r.authToken === 'string' ? r.authToken : null ;
				if(newAuthToken){
					localStorage.setItem('authToken', newAuthToken);
					localStorage.setItem('id_user', r.id_user);
					const newA = {...user, user_password: null};
					setUser(newA);
					setLoginMode('done');
				} else {
					console.error('no authToken returned');
				}
				setIsLoading(false);
			})
			.catch(err=>{
				console.error(err);
			});
		}
	}, [hasLoaded, user]);

	const loading = isLoading ? <Loading/> : null

	const pageTop = <div className="landing-page-top">
		<h1 className="landing-h1">SIMPLY REAL</h1>
	</div>

	const r = <span style={{fontSize:10,verticalAlign:'super'}}>&reg;</span>

	const w1 = 430; // width of phone
	const m1 = 10;
	const w2 = w1 - (m1*2);
	const w3 = w2 - (m1*2);
	const wd = 120;
	const w4 = w3 - (m1*2);
	// const w5 = w4 - (m1*2);
	const wC1 = 40; // first letter to find contact
	const wC2 = 330;// contact if first letter showing
	const wCy = 250 // city
	const wSt = 60; // state
	const wZp = 70; // zip

	return <div className='the-app'>
	 { loginMode === 'reset' ?

			<div className="g0">
				<div className="g2">
					{pageTop}
					<label className='label3'>
						Email
						<input className='input3'
							value={user.user_email || ''}
							onChange={e=>handleUserChange('user_email', e.target.value)}/>
					</label>
					<p>&nbsp;</p>
					<p>&nbsp;</p>
					<div onClick={()=>resetPw()} className='button2'>
						<p className='button2-text'>RESET PASSWORD</p>
					</div> 
					<p>&nbsp;</p>
					<div onClick={()=>setLoginMode('login')} className='button4'>
						<p className='button4-text'>Log In</p>
					</div>
					<p>&nbsp;</p>
					<div onClick={()=>setLoginMode('about')} className='button4'>
						<p className='button4-text'>About</p>
					</div>
					{loading}	
				</div>
			</div> :

		loginMode === 'done' ?
		<App/> :

		loginMode === 'about' ?

		<div className="g0">
			<div className="g2">
				<div onClick={()=>setLoginMode('login')} className='button4'>
					<p className='button4-text'>Log In</p>
				</div>
				{loading}
			</div>
		</div> :

		<div className="g0">
			<div className="g2">
				{pageTop}
				<label className='label3'>
					Email
					<input className='input3'
						value={user.user_email || ''}
						onChange={e=>handleUserChange('user_email', e.target.value)}/>
				</label>
				<label className='label3'>
					Password
					<input className='input3'
						value={user.user_password || ''}
						onChange={e=>handleUserChange('user_password', e.target.value)}/>
				</label>
				<p>&nbsp;</p>
				<p>&nbsp;</p>
				<div onClick={()=>logIn()} className='button2'>
					<p className='button2-text'>LOG IN</p>
				</div>
				<p>&nbsp;</p>
				<div onClick={()=>setLoginMode('reset')} className='button4'>
					<p className='button4-text'>Reset Password</p>
				</div>
				<p>&nbsp;</p>
				<div onClick={()=>setLoginMode('about')} className='button4'>
					<p className='button4-text'>About</p>
				</div>
				{loading}
			</div> 
		</div>
		}
		<style>{`
			.loader-background {
				position: fixed;
				height: 100vh;
				width: 100vw;
				top: 0;
				left: 0;
				justify-content: center;
				align-items: center;
			}
			.loader-fill {
				position: absolute;
				height: 100vh;
				width: 100vw;
				top: 0;
				left: 0;
				background-color: ${colorsHash.good1};
				opacity: 0.7;
			}

			.loader {
				--R: 150px;
				--g1: ${colorsHash.good8} 96%, #0000;
				--g2: #eeeeee 96%, #0000;
				width: calc(2*var(--R));
				aspect-ratio: 1;
				border-radius: 50%;
				display: grid;
				-webkit-mask: linear-gradient(#000 0 0);
				animation: l30 2s infinite linear;
			}
			.loader::before,
			.loader::after{
				content:"";
				grid-area: 1/1;
				width: 50%;
				background:
					radial-gradient(farthest-side,var(--g1)) calc(var(--R) + 0.866*var(--R) - var(--R)) calc(var(--R) - 0.5*var(--R)   - var(--R)),
					radial-gradient(farthest-side,var(--g1)) calc(var(--R) + 0.866*var(--R) - var(--R)) calc(var(--R) - 0.5*var(--R)   - var(--R)),
					radial-gradient(farthest-side,var(--g2)) calc(var(--R) + 0.5*var(--R)   - var(--R)) calc(var(--R) - 0.866*var(--R) - var(--R)),
					radial-gradient(farthest-side,var(--g1)) 0 calc(-1*var(--R)),
					radial-gradient(farthest-side,var(--g2)) calc(var(--R) - 0.5*var(--R)   - var(--R)) calc(var(--R) - 0.866*var(--R) - var(--R)),
					radial-gradient(farthest-side,var(--g1)) calc(var(--R) - 0.866*var(--R) - var(--R)) calc(var(--R) - 0.5*var(--R)   - var(--R)),
					radial-gradient(farthest-side,var(--g2)) calc(-1*var(--R))  0,
					radial-gradient(farthest-side,var(--g1)) calc(var(--R) - 0.866*var(--R) - var(--R)) calc(var(--R) + 0.5*var(--R)   - var(--R));
				background-size: calc(2*var(--R)) calc(2*var(--R));
				background-repeat :no-repeat;
			}
			.loader::after {
			transform: rotate(180deg);
			transform-origin: right;
			}

			@keyframes l30 {
				100% {transform: rotate(-1turn)}
			}


			.landing-page-top {
				height: 35vh;
				justify-content: center;
				align-items: center;
				flex-direction: column;
			}
			.landing-h1 {
				font-size: 80px;
				text-align: center;
				line-height: 150%;
				letter-spacing: 7px;
				background-image: linear-gradient(to right, ${colorsHash.good4}, ${colorsHash.grand6});
				background-clip: text;
				-webkit-background-clip: text;
				color: transparent;
				display: inline-block;
			}
			.landing-screen {
				align-items: center;
				justify-content: center;
				flex-wrap: wrap;
				width: 100vw;
				padding: 5vw;
			}
		`}</style>
	</div>

}