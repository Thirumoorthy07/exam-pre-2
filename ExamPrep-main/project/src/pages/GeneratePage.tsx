import React, { useState, ChangeEvent, FormEvent } from 'react';
import { generateQuestions, GeneratedQuestion } from '../utils/gemini';

interface ContentInput {
  id: number;
  type: 'file' | 'text';
  file: File | null;
  text: string;
}

type GenerationMode = '2mark' | '16mark-1' | '16mark-2' | '16mark-3';

const GeneratePage: React.FC = () => {
  const [mainContent, setMainContent] = useState<ContentInput>({ id: 0, type: 'text', file: null, text: '' });
  const [questionPapers, setQuestionPapers] = useState<ContentInput[]>([]);
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestion[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedModes, setSelectedModes] = useState<GenerationMode[]>(['2mark']); // Changed to array

  const extractTextFromFile = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target && typeof e.target.result === 'string') {
          resolve(e.target.result);
        } else {
          reject(new Error('Failed to read file.'));
        }
      };
      reader.onerror = (e) => {
        reject(new Error(`Error reading file: ${e.target?.error?.message}`));
      };
      reader.readAsText(file);
    });
  };

  const handleMainContentChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, type: 'file' | 'text') => {
    if (type === 'file') {
      const file = (e.target as HTMLInputElement).files?.[0] || null;
      setMainContent({ id: 0, type: 'file', file, text: '' });
    } else {
      setMainContent({ id: 0, type: 'text', file: null, text: e.target.value });
    }
  };

  const handleQuestionPaperChange = (id: number, e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, type: 'file' | 'text') => {
    setQuestionPapers(prevQPs =>
      prevQPs.map(qp => {
        if (qp.id === id) {
          if (type === 'file') {
            const file = (e.target as HTMLInputElement).files?.[0] || null;
            return { ...qp, type: 'file', file, text: '' };
          } else {
            return { ...qp, type: 'text', file: null, text: e.target.value };
          }
        }
        return qp;
      })
    );
  };

  const addQuestionPaperInput = () => {
    if (questionPapers.length < 5) {
      setQuestionPapers(prevQPs => [
        ...prevQPs,
        { id: prevQPs.length > 0 ? Math.max(...prevQPs.map(qp => qp.id)) + 1 : 1, type: 'text', file: null, text: '' }
      ]);
    }
  };

  const removeQuestionPaperInput = (id: number) => {
    setQuestionPapers(prevQPs => prevQPs.filter(qp => qp.id !== id));
  };

  const handleModeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setSelectedModes(prevModes =>
      checked
        ? [...prevModes, value as GenerationMode]
        : prevModes.filter(mode => mode !== value)
    );
  };

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedQuestions([]);

    if (selectedModes.length === 0) {
      setError('Please select at least one generation mode.');
      setLoading(false);
      return;
    }

    let currentMainContentText = '';
    if (mainContent.type === 'file' && mainContent.file) {
      try {
        currentMainContentText = await extractTextFromFile(mainContent.file);
      } catch (err) {
        setError('Failed to extract text from main content file.');
        setLoading(false);
        return;
      }
    } else if (mainContent.type === 'text') {
      currentMainContentText = mainContent.text;
    }

    const currentQuestionPaperTexts: string[] = [];
    for (const qp of questionPapers) {
      if (qp.type === 'file' && qp.file) {
        try {
          const text = await extractTextFromFile(qp.file);
          currentQuestionPaperTexts.push(text);
        } catch (err) {
          setError(`Failed to extract text from question paper file: ${qp.file.name}`);
          setLoading(false);
          return;
        }
      } else if (qp.type === 'text') {
        currentQuestionPaperTexts.push(qp.text);
      }
    }

    if (!currentMainContentText && currentQuestionPaperTexts.length === 0) {
      setError('Please provide main content or question papers.');
      setLoading(false);
      return;
    }

    let allGenerated: GeneratedQuestion[] = [];
    for (const mode of selectedModes) {
      try {
        const questions = await generateQuestions(currentMainContentText, currentQuestionPaperTexts, mode);
        allGenerated = [...allGenerated, ...questions];
      } catch (err) {
        console.error(`Error generating questions for mode ${mode}:`, err);
        setError(`Failed to generate questions for mode ${mode}: ${err instanceof Error ? err.message : String(err)}`);
        setLoading(false);
        return;
      }
    }
    setGeneratedQuestions(allGenerated);
    setLoading(false);
  };

  return (
    <div className="container mx-auto p-4 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <h1 className="text-4xl font-extrabold mb-6 text-center text-blue-600 dark:text-blue-400">Generate Study Guide</h1>

      <form onSubmit={handleGenerate} className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 mb-8">
        <div className="mb-6">
          <label htmlFor="main-content-input" className="block text-lg font-semibold mb-2">Main Content (e.g., Syllabus, Notes)</label>
          <input
            type="file"
            id="main-content-file"
            accept=".txt"
            onChange={(e) => handleMainContentChange(e, 'file')}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900 dark:file:text-blue-300 dark:hover:file:bg-blue-800"
            disabled={mainContent.type === 'text' && mainContent.text !== ''}
          />
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Or paste text below:</p>
          <textarea
            className="w-full p-3 border border-gray-300 rounded-md mt-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
            rows={8}
            placeholder="Paste your main content here..."
            value={mainContent.text}
            onChange={(e) => handleMainContentChange(e, 'text')}
            disabled={mainContent.type === 'file' && mainContent.file !== null}
          ></textarea>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Past Question Papers (up to 5)</h2>
          {questionPapers.map((qp, index) => (
            <div key={qp.id} className="border border-gray-300 dark:border-gray-700 rounded-md p-4 mb-4">
              <label htmlFor={`qp-file-${qp.id}`} className="block text-md font-medium mb-2">Question Paper {index + 1}</label>
              <input
                type="file"
                id={`qp-file-${qp.id}`}
                accept=".txt"
                onChange={(e) => handleQuestionPaperChange(qp.id, e, 'file')}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900 dark:file:text-blue-300 dark:hover:file:bg-blue-800"
                disabled={qp.type === 'text' && qp.text !== ''}
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Or paste text below:</p>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-md mt-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
                rows={6}
                placeholder={`Paste content for Question Paper ${index + 1} here...`}
                value={qp.text}
                onChange={(e) => handleQuestionPaperChange(qp.id, e, 'text')}
                disabled={qp.type === 'file' && qp.file !== null}
              ></textarea>
              <button
                type="button"
                onClick={() => removeQuestionPaperInput(qp.id)}
                className="mt-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out"
              >
                Remove
              </button>
            </div>
          ))}
          {questionPapers.length < 5 && (
            <button
              type="button"
              onClick={addQuestionPaperInput}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out"
            >
              Add Question Paper
            </button>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold mb-2">Select Generation Modes</label>
          <div className="grid grid-cols-2 gap-2">
            {(['2mark', '16mark-1', '16mark-2', '16mark-3'] as GenerationMode[]).map((modeOption) => (
              <div key={modeOption} className="flex items-center">
                <input
                  type="checkbox"
                  id={`mode-${modeOption}`}
                  name="generationMode"
                  value={modeOption}
                  checked={selectedModes.includes(modeOption)}
                  onChange={handleModeChange}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                />
                <label htmlFor={`mode-${modeOption}`} className="ml-2 text-gray-700 dark:text-gray-300">
                  {modeOption === '2mark' && '2 Mark Questions'}
                  {modeOption === '16mark-1' && '16 Mark Questions (Units 1-2)'}
                  {modeOption === '16mark-2' && '16 Mark Questions (Units 3-4)'}
                  {modeOption === '16mark-3' && '16 Mark Questions (Unit 5+)'}
                </label>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Study Guide'}
        </button>
      </form>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6 dark:bg-red-900 dark:text-red-300" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      )}

      {generatedQuestions.length > 0 && (
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-center text-green-600 dark:text-green-400">Generated Questions</h2>
          {generatedQuestions.map((q, index) => (
            <div key={index} className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-md">
              <h3 className="text-xl font-semibold mb-2 text-blue-700 dark:text-blue-300">
                Q{index + 1}. {q.question} <span className="text-gray-500 dark:text-gray-400">({q.marks} marks)</span>
              </h3>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{q.answer}</p>
              {q.unit && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Unit: {q.unit}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GeneratePage;