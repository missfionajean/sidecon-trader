import { useState } from "react";
import WelcomeSplash from "./Components/WelcomeSplash";
import TradeLedger from "./Components/TradeLedger";

function App() {
    const [trades, setTrades] = useState([]);

	return (
		<>
			<WelcomeSplash />
            <hr />
            <TradeLedger />
		</>
	);
}

export default App;
