import { useState, useEffect } from 'react'
import axios from "axios";

function App() {
	const [msg, setMsg] = useState('');

	useEffect(() => {
		axios.get("http://localhost:3000/api/test")
		.then((res) => {
			setMsg(res.data.message);
			console.log(res.data.message)
		})
		.catch((err) => {
			setMsg("Error");
			console.log("Error");
		})
	}, [])

	return (
		<>
			TEST
		</>
	)
}

export default App
