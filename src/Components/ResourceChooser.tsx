import resourceColors from "../ResourceColors";

function ResourceChooser({
	resourceCount,
	setResourceCount,
}: {
	resourceCount: Record<string, number>;
	setResourceCount: (arg0: any) => void;
}) {

	// Increment and decrement functions for resource counts
	function incrementResource(resource: string, e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
        e.preventDefault();
		setResourceCount({
			...resourceCount,
			[resource]: resourceCount[resource] + 1,
		});
	}

	function decrementResource(resource: string, e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
		e.preventDefault();
		if (resourceCount[resource] > 0) {
			setResourceCount({
				...resourceCount,
				[resource]: resourceCount[resource] - 1,
			});
		}
	}

	return (
		// map over resources and display their counts with increment/decrement buttons
		<ul
			className="resource-chooser"
			style={{ listStyleType: "none", padding: 0 }}
		>

            <h3>Small Cubes</h3>
			{Object.entries(resourceCount).slice(0, 4).map(([resource, count]) => (
				<li className="resource-item" key={resource}>
					{/* Resource Label */}
					<div className="resource-label">
						{resource}
						<span
							style={{
								backgroundColor: resourceColors[resource],
								width: "20px",
								height: "20px",
								border: "1px solid",
								display: "inline-block",
								marginRight: "10px",
							}}
						/>
					</div>
					{/* Resource Incrementor */}
					<div className="resource-incrementor">
						<button onClick={(e) => decrementResource(resource, e)}>
							-
						</button>
						{count}
						<button onClick={(e) => incrementResource(resource, e)}>
							+
						</button>
					</div>
				</li>
			))}

            {/* Second list */}
            <h3>Large Cubes</h3>
			{Object.entries(resourceCount).slice(4, 8).map(([resource, count]) => (
				<li className="resource-item" key={resource}>
					{/* Resource Label */}
					<div className="resource-label">
						{resource}
						<span
							style={{
								backgroundColor: resourceColors[resource],
								width: "20px",
								height: "20px",
								border: "1px solid",
								display: "inline-block",
								marginRight: "10px",
							}}
						/>
					</div>
					{/* Resource Incrementor */}
					<div className="resource-incrementor">
						<button onClick={(e) => decrementResource(resource, e)}>
							-
						</button>
						{count}
						<button onClick={(e) => incrementResource(resource, e)}>
							+
						</button>
					</div>
				</li>
			))}

            {/* Third list */}
            <h3>Other</h3>
			{Object.entries(resourceCount).slice(8, 12).map(([resource, count]) => (
				<li className="resource-item" key={resource}>
					{/* Resource Label */}
					<div className="resource-label">
						{resource}
						<span
							style={{
								backgroundColor: resourceColors[resource],
								width: "20px",
								height: "20px",
								border: "1px solid",
								display: "inline-block",
								marginRight: "10px",
							}}
						/>
					</div>
					{/* Resource Incrementor */}
					<div className="resource-incrementor">
						<button onClick={(e) => decrementResource(resource, e)}>
							-
						</button>
						{count}
						<button onClick={(e) => incrementResource(resource, e)}>
							+
						</button>
					</div>
				</li>
			))}
		</ul>
	);
}

export default ResourceChooser;
