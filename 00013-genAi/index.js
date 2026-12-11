import {ChatGroq} from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline";

dotenv.config();


const readline = rl.createInterface({
    input:process.stdin,
    output:process.stdout
})


const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey: process.env.GROK_API_KEY
})

while(true){

    const userInput = await readline.question("Enter your question: ") 
    const response = await model.stream(userInput)
    console.log(response.content)
}



