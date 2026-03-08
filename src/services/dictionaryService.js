import axios from 'axios';

const API_BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

// Simulated AI suggestions based on word frequency and patterns
const generateAISuggestions = (searchHistory) => {
  if (searchHistory.length === 0) {
    return [
      'eloquent',
      'serendipity',
      'ephemeral',
      'paradigm',
      'resilience',
    ];
  }

  // Get last 5 searches and suggest related words
  const recentSearches = searchHistory.slice(-5);
  const suggestedWords = [
    'ameliorate',
    'benevolent',
    'candid',
    'diligent',
    'eloquent',
    'fastidious',
    'gregarious',
    'harbinger',
    'idyllic',
    'juxtapose',
  ];

  return suggestedWords.slice(0, 5);
};

// Generate daily challenges
const generateDailyChallenges = () => {
  const challenges = [
    'serendipity',
    'ephemeral',
    'eloquent',
    'benevolent',
    'paradigm',
    'ubiquitous',
    'meticulous',
    'nostalgia',
    'pragmatic',
    'resilience',
  ];

  // Return 5 random challenges for the day
  const shuffled = challenges.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
};

// Search word from dictionary API
const searchWord = async (word) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${word.toLowerCase()}`);
    
    if (response.data && response.data.length > 0) {
      const wordData = response.data[0];
      return {
        word: wordData.word,
        phonetic: wordData.phonetic || '',
        audioUrl: wordData.phonetics?.[0]?.audio || '',
        partOfSpeech: wordData.meanings?.[0]?.partOfSpeech || '',
        definitions: wordData.meanings?.flatMap(m => m.definitions) || [],
        synonyms: wordData.meanings?.flatMap(m => m.synonyms || []) || [],
        antonyms: wordData.meanings?.flatMap(m => m.antonyms || []) || [],
        examples: wordData.meanings?.flatMap(m => 
          m.definitions?.flatMap(d => d.example || []) || []
        ) || [],
        meanings: wordData.meanings,
      };
    }
    return null;
  } catch (error) {
    if (error.response?.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch word definition');
  }
};

// Generate quiz questions based on search history
const generateQuizQuestions = (searchHistory) => {
  if (searchHistory.length === 0) {
    return generateRandomQuizQuestions();
  }

  const questions = [];
  const allWords = [
    ...new Set([
      ...searchHistory.map(h => h.word),
      'serendipity',
      'ephemeral',
      'eloquent',
      'benevolent',
      'paradigm',
      'ubiquitous',
      'meticulous',
      'nostalgia',
      'pragmatic',
      'resilience',
    ]),
  ];

  // Create mix of question types
  // Type 1: Definition to Word (6 questions)
  const definitionQuestions = generateDefinitionQuestions(
    searchHistory,
    allWords
  ).slice(0, 6);

  // Type 2: Word to Definition (4 questions)
  const wordQuestions = generateWordQuestions(searchHistory).slice(0, 4);

  return [...definitionQuestions, ...wordQuestions].slice(0, 10);
};

const generateDefinitionQuestions = (searchHistory, allWords) => {
  const wordDefs = {
    serendipity: 'Finding something good by chance',
    ephemeral: 'Lasting for a very short time',
    eloquent: 'Fluent and persuasive in speaking or writing',
    benevolent: 'Kind and generous',
    paradigm: 'A typical example or pattern of something',
    ubiquitous: 'Present everywhere at once',
    meticulous: 'Showing great attention to detail',
    nostalgia: 'Sentimental longing for the past',
    pragmatic: 'Dealing with things in a realistic way',
    resilience: 'Ability to recover from difficulties',
  };

  const questions = [];
  
  Object.keys(wordDefs).slice(0, 6).forEach((word) => {
    const otherOptions = allWords
      .filter(w => w !== word)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    questions.push({
      id: Math.random(),
      type: 'definition-to-word',
      question: `What word means: "${wordDefs[word]}"?`,
      correctAnswer: word,
      options: [word, ...otherOptions].sort(() => Math.random() - 0.5),
      meaning: wordDefs[word],
    });
  });

  return questions;
};

const generateWordQuestions = (searchHistory) => {
  const sampledWords = searchHistory
    .slice(-10)
    .map(h => ({
      word: h.word,
      meaning: h.definitions?.[0]?.definition || 'To perform or carry out',
    }));

  const questions = [];
  
  sampledWords.slice(0, 4).forEach((item) => {
    const randomMeanings = [
      'To perform or carry out',
      'To understand or comprehend',
      'To move quickly',
      'To feel or experience',
    ];

    const otherMeanings = randomMeanings.filter(m => m !== item.meaning);

    questions.push({
      id: Math.random(),
      type: 'word-to-definition',
      question: `What is the meaning of "${item.word}"?`,
      correctAnswer: item.meaning,
      options: [item.meaning, ...otherMeanings]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4),
    });
  });

  return questions;
};

const generateRandomQuizQuestions = () => {
  const wordDefs = {
    serendipity: 'Finding something good by chance',
    ephemeral: 'Lasting for a very short time',
    eloquent: 'Fluent and persuasive in speaking or writing',
    benevolent: 'Kind and generous',
    paradigm: 'A typical example or pattern of something',
  };

  const questions = [];
  
  Object.keys(wordDefs).forEach((word) => {
    const otherWords = Object.keys(wordDefs).filter(w => w !== word);
    const options = [word, ...otherWords.slice(0, 3)].sort(
      () => Math.random() - 0.5
    );

    questions.push({
      id: Math.random(),
      type: 'definition-to-word',
      question: `What word means: "${wordDefs[word]}"?`,
      correctAnswer: word,
      options,
      meaning: wordDefs[word],
    });
  });

  return questions.slice(0, 10);
};

// Calculate quiz score with detailed analysis
const calculateQuizScore = (questions, answers) => {
  let correctCount = 0;
  const results = [];

  questions.forEach((question, index) => {
    const userAnswer = answers[index];
    const isCorrect = userAnswer === question.correctAnswer;

    if (isCorrect) {
      correctCount++;
    }

    results.push({
      question: question.question,
      type: question.type,
      userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      meaning: question.meaning || question.options[0],
    });
  });

  return {
    score: Math.round((correctCount / questions.length) * 100),
    correctCount,
    totalCount: questions.length,
    percentage: Math.round((correctCount / questions.length) * 100),
    results,
    timestamp: new Date().toISOString(),
  };
};

export {
  searchWord,
  generateAISuggestions,
  generateDailyChallenges,
  generateQuizQuestions,
  calculateQuizScore,
};
