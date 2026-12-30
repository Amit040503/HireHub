import Groq from "groq-sdk";

let groqClient:Groq | null = null;

const getGroqClient = (): Groq => {
    const apiKey = process.env.GROQ_API_KEY;

    if(!apiKey){
        throw new Error("GROQ_API_KEY is missing in environment variables");
    }

    if(!groqClient){
        groqClient = new Groq({
            apiKey,
        });
    }
     
    return groqClient;


}

export default getGroqClient;