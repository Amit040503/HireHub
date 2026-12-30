
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

// Extract text from pdf and docx resume files

const  extractResumeText = async (
    filePath:string,

): Promise<string> => {
    const extension = path.extname(filePath).toLowerCase();
    let extractText ="";

    try {
        if(extension === ".pdf") {
            const fileBuffer = await readFile(filePath);

            const parser = new PDFParse({
                data:fileBuffer,
            });

            try{
                const result =  await parser.getText();
                extractText = result.text;

            } finally{
                await parser.destroy();
            }
        } else if(extension === ".docx") {
                const result = await mammoth.extractRawText({
                    path:filePath,
                });

                extractText  = result.value;
            }  
            else{
                throw new Error( "Unsupported resume format. Only PDF and DOCX are supported.");
            }

            const cleanedText = extractText.trim();

            if(!cleanedText) {
                throw new Error("No readable text found in the resume.");
            }
            return cleanedText;
    }  catch (error) {
    console.error("Resume text extraction failed:", error);
    throw new Error(
      error instanceof Error
        ? error.message
        : "Unable to extract resume text."
    );
  }
};

export default extractResumeText;