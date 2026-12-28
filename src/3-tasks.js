import {useState, useEffect} from 'react';

export default function Tasks(props) {
	const {
		setIsLoading,
		optionsHash,
		areasHash,
		datesHash,
		jobsHash,
		tradesHash,
		statusesHash,
		tasks,
	} = props;

	return <div className='table-container'>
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
				</tr>
			</thead>
			<tbody>
				{
					tasks.map((t,i)=>{
						const theDate = datesHash[`${t.id_date}`] ? datesHash[`${t.id_date}`].date_label : '?'
						const theTrade = tradesHash[`${t.id_trade}`] ? tradesHash[`${t.id_trade}`].trade_name : '?'
						const theJob = jobsHash[`${t.id_job}`] ? jobsHash[`${t.id_job}`].job_name : '?'
						const theArea = areasHash[`${t.id_area}`] ? areasHash[`${t.id_area}`].area_name : '?'
						const theStatus = statusesHash[`${t.id_task_status}`] ? statusesHash[`${t.id_task_status}`].task_status : '?'
						return <tr key={i}>
							<td>{theDate}</td>
							<td>{theTrade}</td>
							<td>{theJob}</td>
							<td>{theArea}</td>
							<td>{t.task_desc}</td>
							<td>{theStatus}</td>
							<td>{t.task_notes}</td>
						</tr>
					})
				}
			</tbody>
		</table>
	</div>
}