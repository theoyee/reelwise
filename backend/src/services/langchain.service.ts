
import { ChatGoogle } from '@langchain/google/node'

import { ChatPromptTemplate } from '@langchain/core/prompts'

import { ChatOpenAI } from '@langchain/openai'
import { RecommendationsSchema } from '../schema/movie.schema.ts';


interface recommendationInputs {
  userPrompt: string;
  genre: string;
  mood: string;
  count: number;
}

const getChatModel = () => {
  const provider = process.env.LLM_PROVIDER ?? "openai";

  if (provider === "google")
    return new ChatGoogle({
      model: 'gemini-2.5-flash',
      temperature: 0.3,
      // lower the temperature, the more consistent
      // less random answers
    });

  return new ChatOpenAI({
    model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
    temperature: 0.3
  })
}

const model = getChatModel();

const promptTemplate = ChatPromptTemplate.fromMessages([
  [
    "system",
    // system message = who the AI is + how it should behave
    // sent on every req before the users message
    // sets the personality and rules for the system
    `You are a movie recommendation expert.

Return high-quality recommendations based on:
- user's request
- genre
- mood
- count

Every movie should feel intentional.
Do not recommend only the most obvious titles every time.`,
  ], [
    "human",
    `
    User request: {userPrompt}


    Preferences:
    - Genre: {genre}
    - Mood: {mood}
    - Number of movies: {count}
    `
  ]
])


export const getRecommendations = async (input: recommendationInputs) => {
  const chain = promptTemplate.pipe(model)
  // .pipe(model) = LCEL (langchain expression language)
  // connect componenets into a chain
  // input - prompttemplate -> variables - call model (gemini) - response


  const response = await chain.invoke({
    userPrompt: input.userPrompt,
    genre: input.genre,
    mood: input.mood,
    count: input.count
  })

  //   In LangChain, chain.invoke() is the standard way to run a chain once with a single input and receive its output.
  //   Think of it as calling a function.

  console.log(response.text);

  return response.text

}


// zod + structured logic
const structuredModel = model.withStructuredOutput(RecommendationsSchema)

export const getStructuredRecommendations = async (input: recommendationInputs) => {

  const chain = promptTemplate.pipe(structuredModel)

  const result = await chain.invoke({
    userPrompt: input.userPrompt,
    genre: input.genre,
    mood: input.mood,
    count: input.count,
  });

  console.log(result);

  return result;
}