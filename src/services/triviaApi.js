const API_BASE_URL = 'https://opentdb.com/api.php';

const cache = {};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchQuestions = async (amount = 10) => {
  if (cache[amount]) {
    return cache[amount];
  }

  const maxRetries = 3;
  let attempt = 0;

  while (attempt <= maxRetries) {
    try {
      const response = await fetch(`${API_BASE_URL}?amount=${amount}&type=multiple`);

      if (!response.ok) {
        if (response.status === 429) {
          throw { isRateLimit: true, message: `HTTP error! status: ${response.status}` };
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.response_code !== 0) {
        throw new Error(`API error! Response code: ${data.response_code}`);
      }

      // Normalize API data to our UI model
      const questions = data.results.map((question, index) => ({
        id: index + 1,
        question: decodeHtmlEntities(question.question),
        options: shuffleArray([
          ...question.incorrect_answers.map(answer => decodeHtmlEntities(answer)),
          decodeHtmlEntities(question.correct_answer)
        ]),
        correctAnswer: decodeHtmlEntities(question.correct_answer),
        category: decodeHtmlEntities(question.category),
        difficulty: question.difficulty
      }));

      cache[amount] = questions;
      return questions;
    } catch (error) {
      if (error.isRateLimit) {
        if (attempt === maxRetries) {
          console.error('Max retries reached for rate limit error.');
          throw error;
        }
        const backoffTime = 2 ** attempt * 1000; // exponential backoff in ms
        console.warn(`Rate limited. Retrying in ${backoffTime}ms...`);
        await delay(backoffTime);
        attempt++;
      } else {
        console.error('Error fetching questions:', error);
        throw error;
      }
    }
  }
};

// Helper function to decode HTML entities
const decodeHtmlEntities = (text) => {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
};

// Helper function to shuffle array
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
