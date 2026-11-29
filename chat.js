
export default async function handler(req, res) {

    // Allow POST requests only
    if (req.method !== "POST") {

        return res.status(405).json({
            error: "Method not allowed"
        });

    }

    // Get secret API key from server environment
    const API_KEY = process.env.OPENAI_API_KEY;

    if (!API_KEY) {

        return res.status(500).json({
            error: "AI API key is not configured."
        });

    }

    // Read student's question
    const message = req.body?.message;

    if (
        typeof message !== "string" ||
        message.trim().length === 0
    ) {

        return res.status(400).json({
            error: "Please enter a valid question."
        });

    }

    if (message.length > 4000) {

        return res.status(413).json({
            error: "Your question is too long."
        });

    }

    try {

        // Connect to OpenAI
        const response = await fetch(
            "https://api.openai.com/v1/responses",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",

                    "Authorization": `Bearer ${API_KEY}`
                },

                body: JSON.stringify({

                    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",

                    instructions: `
                    You are Campus AI, an intelligent academic
                    assistant for college students.

                    Your responsibilities:

                    1. Explain academic concepts.
                    2. Help students understand programming.
                    3. Create personalized study plans.
                    4. Explain mathematics and science.
                    5. Help with examination preparation.
                    6. Suggest learning resources.
                    7. Support project development.

                    Give clear, friendly and accurate answers.

                    Never invent official college information,
                    student marks or attendance records.

                    Encourage students to understand concepts
                    instead of simply copying answers.
                    `,

                    input: message,

                    max_output_tokens: 700

                })
            }
        );

        const data = await response.json();

        if (!response.ok) {

            console.error("OpenAI error:", data.error);

            return res.status(502).json({
                error: "AI service is temporarily unavailable."
            });

        }

        // Extract AI response
        const reply = (data.output || [])
            .flatMap(item => item.content || [])
            .filter(item => item.type === "output_text")
            .map(item => item.text)
            .join("\n");

        return res.status(200).json({

            reply: reply || "Please try asking another question."

        });

    }

    catch (error) {

        console.error("Server error:", error);

        return res.status(500).json({

            error: "Something went wrong. Please try again."

        });

    }

}
