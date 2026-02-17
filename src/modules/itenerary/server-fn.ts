import { createServerFn } from "@tanstack/react-start";
import { zodResponseFormat } from "openai/helpers/zod";
import z from "zod";
import { openai } from "@/utils/openai";

const IteneraryItem = z.object({
	numberOfDay: z.number(),
	time: z.enum(["morning", "afternoon", "evening"]),
	place: z.string(),
	location: z.string(),
	activity: z.string(),
});

const IteneraryResponseSchema = z.object({
	city: z.string(),
	days: z.number(),
	budget: z.number(),
	items: z.array(IteneraryItem),
});

export type ItenerarySchema = z.infer<typeof IteneraryResponseSchema>;

const SYSTEM_PROMPT = `
    You are a good itenerary planner, that always give good place to visit based on user context.

	<important_guidelines>
	- If the budget does not make sense, just fill the all the fields with "Miskin Luu..."
	- For example less than USD 100 / day is does not make sense
	</important_guidelines>
    `;

export const createItenerary = createServerFn({ method: "POST" })
	.inputValidator(
		(data: { city: string; days: number; budget: number }) => data,
	)
	.handler(async ({ data }) => {
		const userPrompt = `
			User Context :

			- Destination City : ${data.city}
			- Days : ${data.days}
			- Budget per days : USD ${data.budget}
			`;

		const res = await openai.chat.completions.parse({
			model: "openai/gpt-oss-120b:free",
			messages: [
				{ role: "system", content: SYSTEM_PROMPT },
				{ role: "user", content: userPrompt },
			],
			response_format: zodResponseFormat(IteneraryResponseSchema, "itenerary"),
		});

		const result = res.choices[0].message.parsed;
		return result;
	});
