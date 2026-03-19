import type { TopicCategory } from '../types';

function sub(id: string, name: string) {
  return { id, name, status: 'not_started' as const, notes: '' };
}

export const defaultTopics: TopicCategory[] = [
  {
    id: 'data-structures',
    name: 'Data Structures',
    description: 'Core data structures for coding interviews',
    subtopics: [
      sub('ds-arrays', 'Arrays'),
      sub('ds-strings', 'Strings'),
      sub('ds-hashmaps', 'Hash Maps'),
      sub('ds-linked-lists', 'Linked Lists'),
      sub('ds-stacks', 'Stacks'),
      sub('ds-queues', 'Queues'),
      sub('ds-trees', 'Trees'),
      sub('ds-graphs', 'Graphs'),
      sub('ds-heaps', 'Heaps'),
    ],
  },
  {
    id: 'algorithms',
    name: 'Algorithms',
    description: 'Essential algorithms and problem-solving patterns',
    subtopics: [
      sub('alg-sorting', 'Sorting'),
      sub('alg-binary-search', 'Binary Search'),
      sub('alg-bfs-dfs', 'BFS/DFS'),
      sub('alg-dynamic-programming', 'Dynamic Programming'),
      sub('alg-greedy', 'Greedy'),
      sub('alg-two-pointers', 'Two Pointers'),
      sub('alg-sliding-window', 'Sliding Window'),
      sub('alg-recursion', 'Recursion'),
    ],
  },
  {
    id: 'system-design',
    name: 'System Design Basics',
    description: 'Foundational system design concepts',
    subtopics: [
      sub('sd-scalability', 'Scalability'),
      sub('sd-load-balancing', 'Load Balancing'),
      sub('sd-caching', 'Caching'),
      sub('sd-db-basics', 'Database Basics'),
      sub('sd-api-design', 'API Design'),
      sub('sd-url-shortener', 'URL Shortener Design'),
      sub('sd-booking-system', 'Booking System Design'),
    ],
  },
  {
    id: 'coding-patterns',
    name: 'Coding Patterns',
    description: 'Live interview coding patterns and communication',
    subtopics: [
      sub('cp-think-aloud', 'Think-Aloud Problem Solving'),
      sub('cp-string-array', 'String/Array Manipulation'),
      sub('cp-edge-cases', 'Edge Case Handling'),
      sub('cp-complexity', 'Complexity Analysis Communication'),
      sub('cp-input-validation', 'Input Validation'),
    ],
  },
  {
    id: 'behavioral',
    name: 'Behavioral / Cultural Fit',
    description: 'Booking.com culture and behavioral prep',
    subtopics: [
      sub('bh-teamwork', 'Teamwork'),
      sub('bh-feedback', 'Feedback'),
      sub('bh-ab-testing', 'A/B Testing'),
      sub('bh-business-model', 'Booking.com Business Model'),
      sub('bh-why-booking', 'Why Booking.com'),
      sub('bh-conflict', 'Conflict Resolution'),
      sub('bh-ownership', 'Ownership & Initiative'),
    ],
  },
  {
    id: 'language-fundamentals',
    name: 'Language Fundamentals',
    description: 'Core language and CS concepts',
    subtopics: [
      sub('lf-closures', 'Closures'),
      sub('lf-async-await', 'Async/Await'),
      sub('lf-array-methods', 'Array Methods'),
      sub('lf-oop', 'OOP'),
      sub('lf-error-handling', 'Error Handling'),
      sub('lf-big-o', 'Big-O Analysis'),
    ],
  },
];
