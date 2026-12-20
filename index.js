import express from "express"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai";
dotenv.config()

const port = process.env.PORT || 5000;
const app = express()

const  ai =  new GoogleGenAI({
  apiKey:process.env.GEMINI_API_KEY,
})


const main = async ()=>{
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: "Explain React.js in simple words"
  })
  console.log(response.text)
}
main()


app.listen(port,()=>{
  console.log("Server started at port",port);
})
