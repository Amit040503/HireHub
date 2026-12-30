
import getGroqClient from "../../config/groq.js";

const testGroqConnection = async (): Promise<string> => {
  const groq = getGroqClient();

  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "Reply with exactly: HireHub AI connection successful.",
      },
    ],
    model: "openai/gpt-oss-20b",
    temperature: 0,
    max_completion_tokens: 50,
  });

  return response.choices[0]?.message?.content ?? "No response received";
};

export default testGroqConnection;
