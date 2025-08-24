import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from '../models/Question.js';

dotenv.config({ path: '.env' });

const SAMPLE = [
  {
    text: 'Which HTTP method is idempotent?',
    options: ['POST', 'PUT', 'PATCH', 'CONNECT'],
    correctIndex: 1
  },
  {
    text: 'What does SQL stand for?',
    options: ['Structured Query Language', 'Simple Query Language', 'Sequential Query Language', 'Stylish Question Language'],
    correctIndex: 0
  },
  {
    text: 'Time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
    correctIndex: 1
  },
  {
    text: 'Which of these is a NoSQL database?',
    options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
    correctIndex: 2
  },
  {
    text: 'In React, which hook manages state?',
    options: ['useState', 'useEffect', 'useMemo', 'useRef'],
    correctIndex: 0
  },
  {
    text: 'JWT typically consists of how many parts?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1
  },
  {
    text: 'Which command initializes a new Node.js project?',
    options: ['node init', 'npm start', 'npm init -y', 'npm build'],
    correctIndex: 2
  },
  {
    text: 'What does REST stand for?',
    options: ['Representational State Transfer', 'Remote Execution Standard Transfer', 'Relational Standard Transaction', 'Resource Event Service Transfer'],
    correctIndex: 0
  },
  {
    text: 'Which HTTP status code means Unauthorized?',
    options: ['400', '401', '403', '404'],
    correctIndex: 1
  },
  {
    text: 'Which of these is a JavaScript runtime?',
    options: ['Django', 'Express', 'Node.js', 'Laravel'],
    correctIndex: 2
  }
];

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('Set MONGO_URI in server/.env before seeding.');
    process.exit(1);
  }
  await mongoose.connect(uri);
  await Question.deleteMany({});
  await Question.insertMany(SAMPLE);
  console.log(`Seeded ${SAMPLE.length} questions.`);
  await mongoose.disconnect();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
