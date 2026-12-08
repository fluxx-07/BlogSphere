
import { GoogleGenAI } from '@google/genai';

let ai;

function getGeminiClient() {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not configured');
    }

    if (!ai) {
        ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
    }

    return ai;
}

export async function improveBlogContent(content) {
    if (
        !content ||
        typeof content !== 'string' ||
        !content.trim()
    ) {
        throw new Error('Valid blog content is required');
    }

    const client = getGeminiClient();
    const startTime = Date.now();

    try {
        const response = await client.models.generateContent({
            model: 'gemini-3.5-flash-lite',

            contents: `
                Improve the following blog content.

                Instructions:
                - Correct grammar and spelling.
                - Improve sentence structure and readability.
                - Make the writing more engaging.
                - Preserve the original meaning and information.
                - Do not invent new facts.
                - Return only the improved blog content.

                Blog content:
                ${content}
            `,

            config: {
                thinkingConfig: {
                    thinkingLevel: 'MINIMAL'
                }
            }
        });

        const improvedContent = response.text?.trim();

        if (!improvedContent) {
            throw new Error('Gemini returned an empty response');
        }

        return improvedContent;

    } finally {
        const duration = (Date.now() - startTime) / 1000;

        console.log(
            `Gemini API call took ${duration.toFixed(2)} seconds`
        );
    }
}
