import { useState } from "react";
import ResourceChooser from "./ResourceChooser";
import AllTrades from "./AllTrades";

// Define the type for resource counts
type ResourceCountTypes = {
	"Life Support": number;
	"Culture": number;
	"Industry": number;
	"Small Wild": number;
	"Information": number;
	"Biotech": number;
	"Electrical": number;
	"Large Wild": number;
	"Ultratech": number;
	"Ships": number;
	"Planets": number;
	"Converters": number;
};

type tradeTypes = {
	tradePartner: string;
	direction: "Incoming" | "Outgoing";
	resources: { [resource: string]: number };
	notes: string;
};

function TradeLedger() {
	// State to hold the list of trades
	const [tradeList, setTradeList] = useState<tradeTypes[]>([]);

	// State to hold new trade direction
	const [direction, setDirection] = useState<"Incoming" | "Outgoing">("Incoming");

	// State to hold resource counts
	const [resourceCount, setResourceCount] = useState<ResourceCountTypes>({
		"Life Support": 0,
		"Culture": 0,
		"Industry": 0,
		"Small Wild": 0,
		"Information": 0,
		"Biotech": 0,
		"Electrical": 0,
		"Large Wild": 0,
		"Ultratech": 0,
		"Ships": 0,
		"Planets": 0,
		"Converters": 0,
	});

    function handleTradeSubmit(e: React.FormEvent<HTMLFormElement>) {
        // Prevent default form submission behavior
        e.preventDefault();

        // Create new trade object
		const newTrade: tradeTypes = {
			tradePartner: (document.getElementById("tradePartner") as HTMLInputElement).value,
			direction: direction,
			resources: Object.fromEntries(
				Object.entries(resourceCount).filter(
					([key, value]) => value > 0
				)
			) as ResourceCountTypes,
			notes: (document.getElementById("notes") as HTMLTextAreaElement).value,
        }

        // Append new trade to trade list
        setTradeList([...tradeList, newTrade]);

        // Reset resource counts after submission
        setResourceCount({
            "Life Support": 0,
            "Culture": 0,
            "Industry": 0,
            "Small Wild": 0,
            "Information": 0,
            "Biotech": 0,
            "Electrical": 0,
            "Large Wild": 0,
            "Ultratech": 0,
            "Ships": 0,
            "Planets": 0,
            "Converters": 0,
        });

        // Reset form fields
        (document.getElementById("tradePartner") as HTMLInputElement).value = "";
        (document.getElementById("notes") as HTMLTextAreaElement).value = "";
    }

	return (
		<>
            <h2>All Trades</h2>
			<AllTrades tradeList={tradeList} />

            <h2>New Trade</h2>
			<form
				className="trade-constructor"
				onSubmit={(e) => handleTradeSubmit(e)}
			>
				<label htmlFor="tradePartner">Trading With</label>
				<input type="text" id="tradePartner" name="tradePartner" required />
				<div>
					<button onClick={(e) => { e.preventDefault(); setDirection("Incoming") }}>Incoming</button>
					<button onClick={(e) => { e.preventDefault(); setDirection("Outgoing") }}>Outgoing</button>
				</div>

				<ResourceChooser
					resourceCount={resourceCount}
					setResourceCount={setResourceCount}
				/>
				<label htmlFor="notes">Notes</label>
				<textarea id="notes" name="notes" />
				<button type="submit">Add To Ledger</button>
			</form>
		</>
	);
}

export default TradeLedger;
