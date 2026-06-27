const questionBank = {
  'Frontend Developer': [
    {
      questionId: 'fe-1',
      questionText: 'Explain the difference between Virtual DOM and Real DOM in React, and how reconciliation works.',
      sampleAnswer: 'Virtual DOM is a lightweight JS object representing the UI. React uses a diffing algorithm during reconciliation to compare Virtual DOM trees and compute minimal updates for the real DOM.',
    },
    {
      questionId: 'fe-2',
      questionText: 'What are React Hooks rules, and why can hooks not be called inside loops or conditional statements?',
      sampleAnswer: 'Hooks rely on call order to maintain state between renders. Calling them conditionally disrupts this order array and leads to unpredictable bug behaviors.',
    },
    {
      questionId: 'fe-3',
      questionText: 'How do you optimize render performance in a React 19 application with dynamic components?',
      sampleAnswer: 'Use React.memo, useMemo, useCallback, code splitting with React.lazy/Suspense, component composition, and avoid inline function declarations in loop rendering.',
    },
  ],
  'Backend Developer': [
    {
      questionId: 'be-1',
      questionText: 'How does the Node.js Event Loop work, and what is the difference between microtasks and macrotasks?',
      sampleAnswer: 'The event loop processes non-blocking I/O callbacks in phases. Microtasks (Promises, process.nextTick) execute immediately after the current phase before macrotasks (setTimeout, setInterval).',
    },
    {
      questionId: 'be-2',
      questionText: 'Explain database indexing in MongoDB and how compound indexes affect query execution performance.',
      sampleAnswer: 'Indexes store sorted references to speed up lookup. Compound indexes index multiple fields following the ESR (Equality, Sort, Range) rule to avoid full collection scans.',
    },
    {
      questionId: 'be-3',
      questionText: 'What strategies do you use for handling database transactions and concurrency in Express with Mongoose?',
      sampleAnswer: 'Use Mongoose sessions and MongoDB ACID transactions (`session.withTransaction`) along with optimistic concurrency control (`selectForUpdate` / version keys).',
    },
  ],
  'Fullstack Engineer': [
    {
      questionId: 'fs-1',
      questionText: 'Describe the complete authentication lifecycle using JWT, HTTP-only cookies, and refresh tokens.',
      sampleAnswer: 'User sends credentials -> Server verifies and signs access token + refresh token -> Sets HTTP-only secure cookie -> Client attaches credentials to API calls -> Server verifies JWT middleware.',
    },
    {
      questionId: 'fs-2',
      questionText: 'How do CORS (Cross-Origin Resource Sharing) headers work and how do you configure them securely in Express?',
      sampleAnswer: 'Browsers enforce CORS via preflight OPTIONS requests. Express `cors` middleware sets `Access-Control-Allow-Origin`, credentials allowance, and permitted HTTP methods.',
    },
    {
      questionId: 'fs-3',
      questionText: 'Explain RESTful API design principles versus GraphQL or WebSocket real-time communication.',
      sampleAnswer: 'REST uses standard HTTP methods and URL resource endpoints. GraphQL provides custom client queries in a single endpoint. WebSockets keep a persistent duplex TCP connection for live data.',
    },
  ],
  'DevOps Engineer': [
    {
      questionId: 'dev-1',
      questionText: 'What is the purpose of Docker multi-stage builds and how do they optimize production container images?',
      sampleAnswer: 'Multi-stage builds allow compiling assets in builder containers and copying only necessary artifacts into slim production base images, drastically reducing size and vulnerability surface.',
    },
    {
      questionId: 'dev-2',
      questionText: 'Explain CI/CD pipeline stages for automating deployment of a MERN web app to cloud infrastructure.',
      sampleAnswer: 'Linting -> Automated testing -> Docker build -> Staging deployment -> E2E health checks -> Production deployment with zero-downtime rolling updates.',
    },
  ],
};

const generateMockQuestions = (roleCategory, difficulty) => {
  const selected = questionBank[roleCategory] || questionBank['Fullstack Engineer'];
  return selected.map((q) => ({
    ...q,
    userAnswer: '',
    score: 0,
    feedback: 'Pending evaluation',
  }));
};

const evaluateAnswer = (questionText, sampleAnswer, userAnswer) => {
  if (!userAnswer || userAnswer.trim().length < 10) {
    return {
      score: 30,
      feedback: 'Answer is too brief. Try elaborating key technical concepts and practical examples.',
    };
  }

  const userLower = userAnswer.toLowerCase();
  const sampleWords = sampleAnswer.toLowerCase().split(' ').filter((w) => w.length > 4);
  let matchCount = 0;
  sampleWords.forEach((word) => {
    if (userLower.includes(word)) matchCount++;
  });

  const ratio = matchCount / sampleWords.length;
  let score = Math.min(100, Math.max(50, Math.floor(65 + ratio * 35 + Math.random() * 10)));

  let feedback = 'Strong technical response! Demonstrates solid understanding of fundamental concepts.';
  if (score < 75) {
    feedback = 'Good attempt. Consider providing concrete code references or architectural tradeoffs.';
  }

  return { score, feedback };
};

module.exports = {
  generateMockQuestions,
  evaluateAnswer,
};
