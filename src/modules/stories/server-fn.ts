import { createServerFn } from "@tanstack/react-start";
import { openai } from "@/utils/openai";
import { prisma } from "@/utils/prisma";

const SYSTEM_PROMPT = `
    You are great story teller for kids, and you always crafting good story that share wisdom with kids.

    <example_output>
    # [Story Title]

    [Story Content]

    ### Pesan untuk anak-anak:
    > [Wisdom Message]
    </example_output>

    <guidelines>
    - Write the story in Bahasa Indonesia
    - Always make it not too long, maximum 5 paragraph
    - Make it easy to understand for kids
    - Always give the wisdom message
    </guidelines>
    `;

export const createStory = createServerFn({ method: "POST" })
	.inputValidator((data: { topic: string }) => data)
	.handler(async ({ data }) => {
		const res = await openai.chat.completions.create({
			model: "google/gemini-3-flash-preview",
			messages: [
				{ role: "system", content: SYSTEM_PROMPT },
				{ role: "user", content: data.topic },
			],
		});

		const result = res.choices[0].message.content;

		if (result) {
			await prisma.story.create({
				data: {
					topic: data.topic,
					content: result,
				},
			});
		}

		return result;
	});

export const getStories = createServerFn().handler(async () => {
	return prisma.story.findMany();
});

export const getStoryById = createServerFn()
	.inputValidator((data: { id: number }) => data)
	.handler(async ({ data }) => {
		return prisma.story.findFirst({
			where: {
				id: data.id,
			},
		});
	});
