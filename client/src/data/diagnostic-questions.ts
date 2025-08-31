export interface DiagnosticQuestion {
  id: string;
  category: 'bigO' | 'ds' | 'algo' | 'complexity';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: 'bigO_1',
    category: 'bigO',
    question: 'What is the time complexity of binary search on a sorted array?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
    correctAnswer: 1,
    explanation: 'Binary search divides the search space in half each time, resulting in O(log n) complexity.'
  },
  {
    id: 'bigO_2',
    category: 'bigO',
    question: 'What is the time complexity of inserting an element at the beginning of an array?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 2,
    explanation: 'Inserting at the beginning requires shifting all existing elements, making it O(n).'
  },
  {
    id: 'ds_1',
    category: 'ds',
    question: 'Which data structure uses LIFO (Last In, First Out) principle?',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correctAnswer: 1,
    explanation: 'Stack follows LIFO principle where the last element added is the first one removed.'
  },
  {
    id: 'ds_2',
    category: 'ds',
    question: 'What is the average time complexity for search in a hash table?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 0,
    explanation: 'Hash tables provide O(1) average case lookup through direct indexing.'
  },
  {
    id: 'ds_3',
    category: 'ds',
    question: 'Which data structure is best for implementing a priority queue?',
    options: ['Array', 'Linked List', 'Heap', 'Stack'],
    correctAnswer: 2,
    explanation: 'Heaps provide efficient priority queue operations with O(log n) insertion and extraction.'
  },
  {
    id: 'algo_1',
    category: 'algo',
    question: 'Which sorting algorithm has the best worst-case time complexity?',
    options: ['Quick Sort', 'Merge Sort', 'Bubble Sort', 'Selection Sort'],
    correctAnswer: 1,
    explanation: 'Merge Sort has O(n log n) worst-case complexity, while Quick Sort can degrade to O(n²).'
  },
  {
    id: 'algo_2',
    category: 'algo',
    question: 'What algorithm is commonly used to find the shortest path in a weighted graph?',
    options: ['BFS', 'DFS', 'Dijkstra', 'Binary Search'],
    correctAnswer: 2,
    explanation: 'Dijkstra\'s algorithm efficiently finds shortest paths in weighted graphs.'
  },
  {
    id: 'complexity_1',
    category: 'complexity',
    question: 'What is the space complexity of merge sort?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 2,
    explanation: 'Merge sort requires O(n) extra space for the temporary arrays used during merging.'
  },
  {
    id: 'complexity_2',
    category: 'complexity',
    question: 'Which has better space complexity for large datasets?',
    options: ['In-place sorting', 'External sorting', 'Recursive algorithms', 'Dynamic programming'],
    correctAnswer: 0,
    explanation: 'In-place algorithms modify the input directly, using only O(1) extra space.'
  },
  {
    id: 'bigO_3',
    category: 'bigO',
    question: 'What is the time complexity of finding the maximum element in an unsorted array?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctAnswer: 2,
    explanation: 'You must examine every element to find the maximum, resulting in O(n) complexity.'
  },
  {
    id: 'ds_4',
    category: 'ds',
    question: 'Which data structure allows efficient insertion and deletion at both ends?',
    options: ['Array', 'Stack', 'Queue', 'Deque'],
    correctAnswer: 3,
    explanation: 'Deque (double-ended queue) allows O(1) operations at both front and back.'
  },
  {
    id: 'algo_3',
    category: 'algo',
    question: 'What is the key idea behind dynamic programming?',
    options: ['Divide and conquer', 'Storing subproblem solutions', 'Greedy choices', 'Random sampling'],
    correctAnswer: 1,
    explanation: 'Dynamic programming stores solutions to subproblems to avoid redundant calculations.'
  },
  {
    id: 'ds_5',
    category: 'ds',
    question: 'What is the main advantage of a linked list over an array?',
    options: ['Better cache locality', 'O(1) random access', 'Dynamic size', 'Less memory usage'],
    correctAnswer: 2,
    explanation: 'Linked lists can grow and shrink dynamically, unlike fixed-size arrays.'
  },
  {
    id: 'complexity_3',
    category: 'complexity',
    question: 'What does it mean for an algorithm to be "in-place"?',
    options: ['It runs quickly', 'It uses O(1) extra space', 'It sorts the data', 'It uses recursion'],
    correctAnswer: 1,
    explanation: 'In-place algorithms use only a constant amount of extra memory space.'
  },
  {
    id: 'algo_4',
    category: 'algo',
    question: 'Which algorithm is best for finding cycles in a linked list?',
    options: ['Binary search', 'Floyd\'s cycle detection', 'Merge sort', 'Hash table lookup'],
    correctAnswer: 1,
    explanation: 'Floyd\'s cycle detection (tortoise and hare) efficiently detects cycles using O(1) space.'
  }
];
