import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
  throw new Error('OpenAI API key is missing. Please check your environment variables.');
}

const openai = new OpenAI({
  apiKey,
  baseURL: 'https://api.openai.com/v1', // Ensure we're using the correct base URL
  defaultHeaders: {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json'
  },
  dangerouslyAllowBrowser: true
});

export interface GeneratedQuestion {
  question: string;
  answer: string;
  marks: number;
  unit?: number;
}

export async function generateQuestions(syllabusContent: string, questionPapersContent: string[]): Promise<GeneratedQuestion[]> {
  try {
    // Generate two mark questions
    const twoMarkResponse = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert exam preparation assistant. Generate unique two mark questions and answers based on the provided syllabus and past question papers. Each answer should be concise and focused. Return the response as a JSON array with objects containing 'question', 'answer', and 'marks' fields."
        },
        {
          role: "user",
          content: `Analyze this syllabus and question papers to generate 25 important two mark questions with answers:\n\nSyllabus: ${syllabusContent}\n\nPast Papers: ${questionPapersContent.join('\n')}`
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    let twoMarkQuestions: GeneratedQuestion[] = [];
    try {
      const content = twoMarkResponse.choices[0]?.message?.content;
      if (content) {
        twoMarkQuestions = JSON.parse(content);
      }
    } catch (parseError) {
      console.error('Error parsing two mark questions:', parseError);
      twoMarkQuestions = [];
    }

    // Generate sixteen mark questions
    const sixteenMarkResponse = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert exam preparation assistant. Generate unique sixteen mark questions and detailed answers based on the provided syllabus and past question papers. Each answer should follow this structure: 1) Definition/Introduction, 2-4) Real-world examples and detailed explanations, 5) Summary. Return the response as a JSON array with objects containing 'question', 'answer', 'marks', and 'unit' fields."
        },
        {
          role: "user",
          content: `Analyze this syllabus and question papers to generate 15 important sixteen mark questions (3 per unit) with detailed answers:\n\nSyllabus: ${syllabusContent}\n\nPast Papers: ${questionPapersContent.join('\n')}`
        }
      ],
      temperature: 0.7,
      max_tokens: 3000
    });

    let sixteenMarkQuestions: GeneratedQuestion[] = [];
    try {
      const content = sixteenMarkResponse.choices[0]?.message?.content;
      if (content) {
        sixteenMarkQuestions = JSON.parse(content);
      }
    } catch (parseError) {
      console.error('Error parsing sixteen mark questions:', parseError);
      sixteenMarkQuestions = [];
    }

    return [...twoMarkQuestions, ...sixteenMarkQuestions];
  } catch (error) {
    console.error('Error generating questions:', error);
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        throw new Error('There was an issue with the OpenAI API key. Please check your configuration.');
      } else if (error.message.includes('rate limit')) {
        throw new Error('Rate limit exceeded. Please try again in a few moments.');
      }
    }
    throw error;
  }
}