import resourceColors from "../ResourceColors";

type Trade = {
	direction: "Incoming" | "Outgoing";
	tradePartner: string;
	resources: { [resource: string]: number };
	notes: string;
};

function AllTrades({ tradeList }: { tradeList: Trade[] }) {
	return (
		<>
			<ul
				className="trade-list"
				style={{ listStyleType: "none", padding: 0 }}
			>
				{tradeList.map((trade, index) => (
					<li className="trade-entry" key={index}>
						{trade.direction === "Incoming"
							? trade.tradePartner + " → You"
							: "You → " + trade.tradePartner}
						{Object.entries(trade.resources).map(
							([resource, count]) => (
								<div className="trade-terms">
									<span
										style={{
											backgroundColor:
												resourceColors[resource],
											width: "20px",
											height: "20px",
											border: "1px solid",
											display: "inline-block",
											marginRight: "10px",
										}}
									/>
									{count}
								</div>
							)
						)}
						{trade.notes ? <div className="trade-notes">Note: {trade.notes}</div> : null}
					</li>
				))}
			</ul>
		</>
	);
}
export default AllTrades;
