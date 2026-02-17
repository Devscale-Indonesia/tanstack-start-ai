import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createStory, getStories } from "@/modules/stories/server-fn";

export const Route = createFileRoute("/")({
	component: App,
	loader: () => getStories(),
});

function App() {
	const stories = Route.useLoaderData();

	const [topic, setTopic] = useState("");
	const [result, setResult] = useState<string | null>("");
	const [isLoading, setIsLoading] = useState(false);

	async function handleCreateStory() {
		setIsLoading(true);
		const res = await createStory({
			data: {
				topic,
			},
		});
		setResult(res);
		setIsLoading(false);
	}

	return (
		<div className="max-w-2xl m-auto my-12 space-y-8">
			<section className="space-y-4">
				<h3 className="text-lg font-medium tracking-tight">
					Create kids story
				</h3>
				<Textarea
					value={topic}
					placeholder="Story you'd like to craft..."
					onChange={(e) => setTopic(e.target.value)}
				></Textarea>
				<Button disabled={isLoading} onClick={handleCreateStory}>
					Create
				</Button>
			</section>
			<section>
				{isLoading ? (
					"Generating story ..."
				) : (
					<div className="prose">
						<ReactMarkdown>{result}</ReactMarkdown>
					</div>
				)}
			</section>
			<section>
				{stories.map((story) => {
					return (
						<Link
							to="/stories/$id"
							params={{ id: String(story.id) }}
							key={story.id}
						>
							<div>
								<h3 className="font-medium tracking-tight">{story.topic}</h3>
								<p className="text-sm text-zinc-500">
									{story.content.slice(0, 200)}...
								</p>
							</div>
						</Link>
					);
				})}
			</section>
		</div>
	);
}
