function AllTrades({ tradeList }: { tradeList: object[] }) {
	return (
		<>
			<ul>
				{tradeList.map((trade, index) => (
					<li key={index}>{JSON.stringify(trade)}</li>
				))}
			</ul>
		</>
	);
}
export default AllTrades;