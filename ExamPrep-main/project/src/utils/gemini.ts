import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error('Gemini API key is missing. Please check your environment variables.');
}

// Initialize the Gemini API
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 8192,
  }
});

export interface GeneratedQuestion {
  question: string;
  answer: string;
  marks: number;
  unit?: number;
}

// Rough token estimation (1 token ≈ 4 characters for English text)
function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

// Truncate content to fit within token limits
function truncateContent(content: string[], maxTokens: number = 200000): string {
  let totalTokens = 0;
  const truncatedParts: string[] = [];
  
  for (const part of content) {
    const partTokens = estimateTokens(part);
    if (totalTokens + partTokens <= maxTokens) {
      truncatedParts.push(part);
      totalTokens += partTokens;
    } else {
      // If adding this part would exceed limit, truncate it
      const remainingTokens = maxTokens - totalTokens;
      const remainingChars = remainingTokens * 4;
      if (remainingChars > 100) { // Only add if we have meaningful content
        truncatedParts.push(part.substring(0, remainingChars) + '...');
      }
      break;
    }
  }
  
  return truncatedParts.join('\n\n');
}

export async function generateQuestions(syllabusContent: string, questionPapersContent: string[], mode: '2mark' | '16mark-1' | '16mark-2' | '16mark-3'): Promise<GeneratedQuestion[]> {
  try {
    console.log('Starting question generation...');
    console.log('Mode:', mode);
    console.log('Syllabus content length:', syllabusContent.length);
    console.log('Number of question papers:', questionPapersContent.length);
    console.log('Question papers content lengths:', questionPapersContent.map(content => content.length));
    
    // Combine all content and truncate if necessary
    const allContent = [syllabusContent, ...questionPapersContent];
    const truncatedContent = truncateContent(allContent);
    
    console.log('Truncated content length:', truncatedContent.length);
    console.log('First 500 chars of content:', truncatedContent.substring(0, 500));
    
    let prompt = '';
    if (mode === '2mark') {
      prompt = `You are an expert in Environmental Science (EVS). Analyze ONLY the provided question papers and generate 15 two-mark questions with concise answers (under 30 words each). Return ONLY a valid JSON array of objects with 'question', 'answer', 'marks', and 'unit' fields. Do NOT use your own knowledge or generate questions from other subjects. Do NOT include any markdown or extra text.\n\nQuestion Papers Content:\n${truncatedContent}`;
    } else if (mode === '16mark-1') {
      prompt = `You are an expert in Environmental Science (EVS). Analyze ONLY the provided question papers and generate 5 important sixteen-mark questions (for units 1 and 2). For each question, provide the answer in 5 paragraphs: 1) Definition/Introduction, 2-4) Explanation with real-world context, 5) Summary, what the user should learn, and exam-writing tips. Return ONLY a valid JSON array of objects with 'question', 'answer', 'marks', and 'unit' fields. Do NOT use your own knowledge or generate questions from other subjects. Do NOT include any markdown or extra text.\n\nQuestion Papers Content:\n${truncatedContent}`;
    } else if (mode === '16mark-2') {
      prompt = `You are an expert in Environmental Science (EVS). Analyze ONLY the provided question papers and generate 5 more sixteen-mark questions (for units 3 and 4). For each question, provide the answer in 5 paragraphs: 1) Definition/Introduction, 2-4) Explanation with real-world context, 5) Summary, what the user should learn, and exam-writing tips. Return ONLY a valid JSON array of objects with 'question', 'answer', 'marks', and 'unit' fields. Do NOT use your own knowledge or generate questions from other subjects. Do NOT include any markdown or extra text.\n\nQuestion Papers Content:\n${truncatedContent}`;
    } else if (mode === '16mark-3') {
      prompt = `You are an expert in Environmental Science (EVS). Analyze ONLY the provided question papers and generate 5 more sixteen-mark questions (for unit 5 and any remaining). For each question, provide the answer in 5 paragraphs: 1) Definition/Introduction, 2-4) Explanation with real-world context, 5) Summary, what the user should learn, and exam-writing tips. Return ONLY a valid JSON array of objects with 'question', 'answer', 'marks', and 'unit' fields. Do NOT use your own knowledge or generate questions from other subjects. Do NOT include any markdown or extra text.\n\nQuestion Papers Content:\n${truncatedContent}`;
    }

    const combinedPrompt = prompt;

    console.log('Sending request to Gemini API...');
    console.log('API Key present:', !!apiKey);
    console.log('API Key length:', apiKey?.length);
    
    let result, response;
    try {
      result = await model.generateContent(combinedPrompt);
      response = await result.response;
    
      console.log('API call successful');
      console.log('Response object:', response);
    console.log('Response text length:', response.text().length);
      console.log('Response text:', response.text());
    console.log('First 1000 chars of response:', response.text().substring(0, 1000));
    } catch (apiError) {
      console.error('Gemini API call failed:', apiError);
      throw new Error(`API call failed: ${apiError instanceof Error ? apiError.message : 'Unknown error'}`);
    }
    
    // Check if response is empty
    if (!response.text() || response.text().trim() === '') {
      console.error('Empty response from Gemini API');
      console.log('Full response object:', response);
      console.log('Returning empty questions array due to empty response');
      return [];
    }
    
    let allQuestions: GeneratedQuestion[] = [];
    
    try {
      const content = response.text();
      // Remove markdown code block markers if present
      let cleaned = content.trim();
      if (cleaned.startsWith('```json')) {
        cleaned = cleaned.replace(/^```json/, '').trim();
      }
      if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```/, '').trim();
      }
      if (cleaned.endsWith('```')) {
        cleaned = cleaned.replace(/```$/, '').trim();
      }
      
      // Try to extract and parse JSON array
      const jsonMatch = cleaned.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        console.log('Found JSON match, parsing...');
        try {
        allQuestions = JSON.parse(jsonMatch[0]);
        console.log('Successfully parsed questions:', allQuestions.length);
        } catch (parseError) {
          console.error('Failed to parse JSON match:', parseError);
          // Try to fix common JSON issues
          let fixedJson = jsonMatch[0];
          // Remove trailing commas before closing brackets
          fixedJson = fixedJson.replace(/,(\s*[}\]])/g, '$1');
          // Try to close any unclosed quotes or brackets
          const openBrackets = (fixedJson.match(/\[/g) || []).length;
          const closeBrackets = (fixedJson.match(/\]/g) || []).length;
          const openBraces = (fixedJson.match(/\{/g) || []).length;
          const closeBraces = (fixedJson.match(/\}/g) || []).length;
          
          // Add missing closing brackets/braces
          while (closeBrackets < openBrackets) {
            fixedJson += ']';
          }
          while (closeBraces < openBraces) {
            fixedJson += '}';
          }
          
          try {
            allQuestions = JSON.parse(fixedJson);
            console.log('Successfully parsed fixed JSON:', allQuestions.length);
          } catch (fixedParseError) {
            console.error('Failed to parse fixed JSON:', fixedParseError);
            throw new Error('Invalid JSON format in AI response');
          }
        }
      } else {
        console.error('No JSON array found in response');
        console.log('Full response content:', cleaned);
        // Try to parse the entire cleaned response as JSON
        try {
          allQuestions = JSON.parse(cleaned);
          console.log('Parsed entire response as JSON:', allQuestions.length);
        } catch (fullParseError) {
          console.error('Failed to parse entire response as JSON:', fullParseError);
          throw new Error('Invalid response format from AI');
        }
      }
    } catch (parseError) {
      console.error('Error parsing questions:', parseError);
      console.log('Raw response that failed to parse:', response.text());
      // Don't throw error, just return empty array and let the UI handle it
      allQuestions = [];
    }
    // TIP: To reduce this error, update your prompt to instruct the AI to ONLY return a JSON array, with no extra text or markdown.

    console.log('Returning questions:', allQuestions.length);
    return allQuestions;
  } catch (error) {
    console.error('Error generating questions:', error);
    if (error instanceof Error && error.message.includes('quota')) {
      console.error('Rate limit exceeded, returning empty array');
      return [];
    }
    // Return empty array instead of throwing error
    console.error('Returning empty questions array due to error');
    return [];
  }
}