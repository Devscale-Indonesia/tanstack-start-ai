import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
	createItenerary,
	type ItenerarySchema,
} from "@/modules/itenerary/server-fn";

export const Route = createFileRoute("/itenerary")({
	component: RouteComponent,
});

function RouteComponent() {
	const [userData, setUserData] = useState({
		city: "",
		days: 0,
		budget: 0,
	});
	const [result, setResult] = useState<ItenerarySchema | null>(null);
	const [isLoading, setIsLoading] = useState(false);

	async function handleGenerateItenerary() {
		setIsLoading(true);
		const { city, days, budget } = userData;
		const res = await createItenerary({
			data: {
				city,
				days,
				budget,
			},
		});
		setResult(res);
		setIsLoading(false);
	}

	return (
		<>
			<style>{`
				@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Jost:wght@300;400&display=swap');
				
				:root {
					--color-bg: #FAF9F7;
					--color-surface: #F3F1ED;
					--color-text: #1A1A18;
					--color-text-muted: #8A8680;
					--color-accent: #C9A96E;
					--color-accent-hover: #B8944F;
					--color-border: #E8E4DE;
					--font-display: 'Cormorant Garamond', 'Didot', serif;
					--font-body: 'Jost', 'Futura', sans-serif;
					--ease-luxury: cubic-bezier(0.16, 1, 0.3, 1);
					--duration-slow: 800ms;
					--duration-hover: 450ms;
				}
				
				.luxury-container {
					min-height: 100vh;
					background: var(--color-bg);
					font-family: var(--font-body);
					color: var(--color-text);
					padding: clamp(4rem, 10vh, 8rem) clamp(2rem, 6vw, 6rem);
				}
				
				.luxury-content {
					max-width: 32rem;
					margin: 0 auto;
				}
				
				.luxury-eyebrow {
					font-family: var(--font-body);
					font-size: 0.7rem;
					letter-spacing: 0.2em;
					text-transform: uppercase;
					color: var(--color-text-muted);
					margin-bottom: 2rem;
					animation: fadeUp var(--duration-slow) var(--ease-luxury) forwards;
					opacity: 0;
				}
				
				.luxury-title {
					font-family: var(--font-display);
					font-size: clamp(2.5rem, 5vw, 4rem);
					font-weight: 300;
					letter-spacing: 0.08em;
					line-height: 1.1;
					text-transform: uppercase;
					margin-bottom: 4rem;
					animation: fadeUp var(--duration-slow) var(--ease-luxury) 150ms forwards;
					opacity: 0;
				}
				
				.luxury-form {
					display: flex;
					flex-direction: column;
					gap: 2rem;
					animation: fadeUp var(--duration-slow) var(--ease-luxury) 300ms forwards;
					opacity: 0;
				}
				
				.luxury-field {
					display: flex;
					flex-direction: column;
					gap: 0.75rem;
				}
				
				.luxury-label {
					font-family: var(--font-body);
					font-size: 0.65rem;
					letter-spacing: 0.2em;
					text-transform: uppercase;
					color: var(--color-text-muted);
				}
				
				.luxury-input {
					font-family: var(--font-body);
					font-size: 1rem;
					font-weight: 300;
					letter-spacing: 0.02em;
					background: transparent;
					border: none;
					border-bottom: 1px solid var(--color-border);
					padding: 1rem 0;
					color: var(--color-text);
					width: 100%;
					transition: border-color var(--duration-hover) var(--ease-luxury);
					outline: none;
				}
				
				.luxury-input:focus {
					border-color: var(--color-accent);
				}
				
				.luxury-input::placeholder {
					color: var(--color-text-muted);
					opacity: 0.6;
				}
				
				.luxury-button {
					font-family: var(--font-body);
					font-size: 0.75rem;
					letter-spacing: 0.15em;
					text-transform: uppercase;
					background: transparent;
					color: var(--color-accent);
					border: 1px solid var(--color-accent);
					padding: 1.25rem 2.5rem;
					cursor: pointer;
					margin-top: 1rem;
					align-self: flex-start;
					transition: all var(--duration-hover) var(--ease-luxury);
					display: inline-flex;
					align-items: center;
					gap: 0.75rem;
				}
				
				.luxury-button:hover:not(:disabled) {
					background: var(--color-accent);
					color: var(--color-bg);
					gap: 1.25rem;
				}
				
				.luxury-button:disabled {
					opacity: 0.5;
					cursor: not-allowed;
				}
				
				.luxury-arrow {
					transition: transform var(--duration-hover) var(--ease-luxury);
				}
				
				.luxury-result {
					margin-top: 5rem;
					padding-top: 3rem;
					border-top: 1px solid var(--color-border);
					animation: fadeUp var(--duration-slow) var(--ease-luxury) forwards;
				}
				
				.luxury-result-eyebrow {
					font-family: var(--font-body);
					font-size: 0.7rem;
					letter-spacing: 0.2em;
					text-transform: uppercase;
					color: var(--color-text-muted);
					margin-bottom: 2rem;
				}
				
				.luxury-pre {
					font-family: 'SF Mono', Monaco, monospace;
					font-size: 0.8rem;
					line-height: 1.8;
					color: var(--color-text-muted);
					background: var(--color-surface);
					padding: 2rem;
					overflow-x: auto;
				}
				
				.itinerary-header {
					text-align: center;
					margin-bottom: 4rem;
					padding-bottom: 2rem;
					border-bottom: 1px solid var(--color-border);
				}
				
				.itinerary-city {
					font-family: var(--font-display);
					font-size: clamp(2rem, 4vw, 3rem);
					font-weight: 300;
					letter-spacing: 0.08em;
					text-transform: uppercase;
					margin-bottom: 0.75rem;
				}
				
				.itinerary-meta {
					font-family: var(--font-body);
					font-size: 0.85rem;
					letter-spacing: 0.1em;
					color: var(--color-text-muted);
					text-transform: uppercase;
				}
				
				.itinerary-days {
					display: flex;
					flex-direction: column;
					gap: 4rem;
				}
				
				.day-section {
					position: relative;
				}
				
				.day-header {
					display: flex;
					align-items: center;
					gap: 1rem;
					margin-bottom: 2rem;
				}
				
				.day-number {
					font-family: var(--font-display);
					font-size: 3rem;
					font-weight: 300;
					color: var(--color-accent);
					letter-spacing: 0.05em;
				}
				
				.day-divider {
					flex: 1;
					height: 1px;
					background: var(--color-border);
				}
				
				.day-label {
					font-family: var(--font-body);
					font-size: 0.65rem;
					letter-spacing: 0.25em;
					text-transform: uppercase;
					color: var(--color-text-muted);
				}
				
				.day-items {
					display: flex;
					flex-direction: column;
					gap: 2rem;
				}
				
				.time-slot {
					display: grid;
					grid-template-columns: 100px 1fr;
					gap: 2rem;
					align-items: start;
				}
				
				.time-label {
					font-family: var(--font-body);
					font-size: 0.65rem;
					letter-spacing: 0.2em;
					text-transform: uppercase;
					color: var(--color-text-muted);
					padding-top: 0.5rem;
				}
				
				.activity-card {
					background: var(--color-surface);
					padding: 1.5rem 2rem;
					transition: all var(--duration-hover) var(--ease-luxury);
				}
				
				.activity-card:hover {
					background: var(--color-bg);
					box-shadow: 0 4px 20px rgba(26, 26, 24, 0.06);
				}
				
				.activity-place {
					font-family: var(--font-display);
					font-size: 1.35rem;
					font-weight: 300;
					letter-spacing: 0.03em;
					margin-bottom: 0.25rem;
				}
				
				.activity-location {
					font-family: var(--font-body);
					font-size: 0.75rem;
					letter-spacing: 0.15em;
					text-transform: uppercase;
					color: var(--color-accent);
					margin-bottom: 1rem;
				}
				
				.activity-desc {
					font-family: var(--font-body);
					font-size: 0.95rem;
					line-height: 1.7;
					color: var(--color-text-muted);
					font-weight: 300;
				}
				
				@keyframes fadeUp {
					from {
						opacity: 0;
						transform: translateY(20px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}
			`}</style>
			<div className="luxury-container">
				<div className="luxury-content">
					<p className="luxury-eyebrow">Bespoke Travel Planning</p>
					<h1 className="luxury-title">
						Craft Your
						<br />
						Journey
					</h1>

					<form
						className="luxury-form"
						onSubmit={(e) => {
							e.preventDefault();
							handleGenerateItenerary();
						}}
					>
						<div className="luxury-field">
							<label htmlFor="city" className="luxury-label">
								Destination
							</label>
							<input
								id="city"
								type="text"
								className="luxury-input"
								placeholder="City, Country"
								value={userData.city}
								onChange={(e) =>
									setUserData({ ...userData, city: e.target.value })
								}
							/>
						</div>

						<div className="luxury-field">
							<label htmlFor="days" className="luxury-label">
								Duration
							</label>
							<input
								id="days"
								type="number"
								className="luxury-input"
								placeholder="Number of days"
								value={userData.days || ""}
								onChange={(e) =>
									setUserData({ ...userData, days: Number(e.target.value) })
								}
							/>
						</div>

						<div className="luxury-field">
							<label htmlFor="budget" className="luxury-label">
								Daily Budget
							</label>
							<input
								id="budget"
								type="number"
								className="luxury-input"
								placeholder="Amount per day"
								value={userData.budget || ""}
								onChange={(e) =>
									setUserData({ ...userData, budget: Number(e.target.value) })
								}
							/>
						</div>

						<button
							type="submit"
							className="luxury-button"
							disabled={isLoading}
						>
							{isLoading ? "Creating..." : "Create Itinerary"}
							<span className="luxury-arrow">→</span>
						</button>
					</form>

					{result && (
						<div className="luxury-result">
							<p className="luxury-result-eyebrow">Your Journey Awaits</p>

							<div className="itinerary-header">
								<h2 className="itinerary-city">{result.city}</h2>
								<p className="itinerary-meta">
									{result.days} Days · ${result.budget} per day
								</p>
							</div>

							<div className="itinerary-days">
								{Array.from({ length: result.days }, (_, i) => i + 1).map(
									(dayNum) => {
										const dayItems = result.items.filter(
											(item) => item.numberOfDay === dayNum,
										);
										return (
											<div key={dayNum} className="day-section">
												<div className="day-header">
													<span className="day-number">
														{String(dayNum).padStart(2, "0")}
													</span>
													<span className="day-divider" />
													<span className="day-label">Day</span>
												</div>

												<div className="day-items">
													{["morning", "afternoon", "evening"].map(
														(timeOfDay) => {
															const item = dayItems.find(
																(item) => item.time === timeOfDay,
															);
															if (!item) return null;
															return (
																<div key={timeOfDay} className="time-slot">
																	<span className="time-label">
																		{timeOfDay}
																	</span>
																	<div className="activity-card">
																		<h3 className="activity-place">
																			{item.place}
																		</h3>
																		<p className="activity-location">
																			{item.location}
																		</p>
																		<p className="activity-desc">
																			{item.activity}
																		</p>
																	</div>
																</div>
															);
														},
													)}
												</div>
											</div>
										);
									},
								)}
							</div>
						</div>
					)}
				</div>
			</div>
		</>
	);
}
