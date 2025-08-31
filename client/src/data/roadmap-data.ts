export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  category: 'foundations' | 'dataStructures' | 'algorithms' | 'advanced';
  prerequisites: string[];
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  progress: number; // 0-100
  problems: Problem[];
  resources: Resource[];
}

export interface Problem {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  topicId: string;
}

export interface Resource {
  title: string;
  type: 'article' | 'video' | 'interactive';
  url?: string;
  content?: string;
}

export const roadmapData: RoadmapNode[] = [
  {
    id: 'basic-algorithms',
    title: 'Basic Algorithms',
    description: 'Fundamental sorting and searching algorithms',
    category: 'foundations',
    prerequisites: [],
    status: 'completed',
    progress: 100,
    problems: [
      {
        id: 'linear-search',
        title: 'Linear Search',
        difficulty: 'easy',
        description: 'Find an element in an unsorted array',
        topicId: 'basic-algorithms'
      }
    ],
    resources: [
      {
        title: 'Introduction to Algorithms',
        type: 'article',
        content: 'Learn the basics of algorithmic thinking and problem-solving approaches.'
      }
    ]
  },
  {
    id: 'time-complexity',
    title: 'Time Complexity',
    description: 'Big-O notation and algorithmic efficiency',
    category: 'foundations',
    prerequisites: [],
    status: 'completed',
    progress: 100,
    problems: [
      {
        id: 'complexity-analysis',
        title: 'Analyze Algorithm Complexity',
        difficulty: 'easy',
        description: 'Practice identifying time and space complexity',
        topicId: 'time-complexity'
      }
    ],
    resources: [
      {
        title: 'Big-O Notation Guide',
        type: 'article',
        content: 'Master the fundamentals of algorithmic complexity analysis.'
      }
    ]
  },
  {
    id: 'arrays-lists',
    title: 'Arrays & Lists',
    description: 'Dynamic arrays, linked lists, and list operations',
    category: 'dataStructures',
    prerequisites: ['basic-algorithms'],
    status: 'completed',
    progress: 100,
    problems: [
      {
        id: 'array-operations',
        title: 'Array Manipulation',
        difficulty: 'easy',
        description: 'Practice common array operations and transformations',
        topicId: 'arrays-lists'
      }
    ],
    resources: [
      {
        title: 'Arrays and Dynamic Arrays',
        type: 'interactive',
        content: 'Interactive guide to array data structures and operations.'
      }
    ]
  },
  {
    id: 'hash-tables',
    title: 'Hash Tables',
    description: 'Hash maps, collision handling, and applications',
    category: 'dataStructures',
    prerequisites: ['arrays-lists'],
    status: 'in-progress',
    progress: 30,
    problems: [
      {
        id: 'two-sum',
        title: 'Two Sum',
        difficulty: 'easy',
        description: 'Find two numbers in an array that add up to a target sum',
        topicId: 'hash-tables'
      },
      {
        id: 'group-anagrams',
        title: 'Group Anagrams',
        difficulty: 'medium',
        description: 'Group strings that are anagrams of each other',
        topicId: 'hash-tables'
      }
    ],
    resources: [
      {
        title: 'Hash Tables Deep Dive',
        type: 'article',
        content: 'Comprehensive guide to hash table implementation and use cases.'
      },
      {
        title: 'Collision Resolution Techniques',
        type: 'video',
        content: 'Learn different approaches to handling hash collisions.'
      }
    ]
  },
  {
    id: 'stacks-queues',
    title: 'Stacks & Queues',
    description: 'LIFO/FIFO data structures and their applications',
    category: 'dataStructures',
    prerequisites: ['hash-tables'],
    status: 'locked',
    progress: 0,
    problems: [
      {
        id: 'valid-parentheses',
        title: 'Valid Parentheses',
        difficulty: 'easy',
        description: 'Check if parentheses are properly balanced',
        topicId: 'stacks-queues'
      },
      {
        id: 'implement-queue',
        title: 'Implement Queue using Stacks',
        difficulty: 'medium',
        description: 'Build a queue using only stack operations',
        topicId: 'stacks-queues'
      }
    ],
    resources: [
      {
        title: 'Stack and Queue Operations',
        type: 'interactive',
        content: 'Hands-on practice with stack and queue data structures.'
      }
    ]
  },
  {
    id: 'binary-trees',
    title: 'Binary Trees',
    description: 'Tree traversals, BST operations, and tree algorithms',
    category: 'algorithms',
    prerequisites: ['stacks-queues'],
    status: 'locked',
    progress: 0,
    problems: [
      {
        id: 'tree-traversal',
        title: 'Binary Tree Traversal',
        difficulty: 'medium',
        description: 'Implement in-order, pre-order, and post-order traversals',
        topicId: 'binary-trees'
      },
      {
        id: 'validate-bst',
        title: 'Validate Binary Search Tree',
        difficulty: 'medium',
        description: 'Check if a binary tree is a valid BST',
        topicId: 'binary-trees'
      }
    ],
    resources: [
      {
        title: 'Binary Tree Fundamentals',
        type: 'article',
        content: 'Learn the basics of binary tree data structures and operations.'
      }
    ]
  },
  {
    id: 'heaps',
    title: 'Heaps & Priority Queues',
    description: 'Min/max heaps and priority queue implementations',
    category: 'algorithms',
    prerequisites: ['binary-trees'],
    status: 'locked',
    progress: 0,
    problems: [
      {
        id: 'kth-largest',
        title: 'Kth Largest Element',
        difficulty: 'medium',
        description: 'Find the kth largest element in an array',
        topicId: 'heaps'
      }
    ],
    resources: [
      {
        title: 'Heap Data Structure',
        type: 'video',
        content: 'Complete guide to heap implementation and applications.'
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Graph Algorithms',
    description: 'BFS, DFS, shortest paths, and graph traversals',
    category: 'algorithms',
    prerequisites: ['binary-trees'],
    status: 'locked',
    progress: 0,
    problems: [
      {
        id: 'graph-traversal',
        title: 'Graph Traversal',
        difficulty: 'medium',
        description: 'Implement BFS and DFS for graph traversal',
        topicId: 'graphs'
      },
      {
        id: 'shortest-path',
        title: 'Shortest Path',
        difficulty: 'hard',
        description: 'Find shortest path between two nodes',
        topicId: 'graphs'
      }
    ],
    resources: [
      {
        title: 'Graph Theory Basics',
        type: 'article',
        content: 'Introduction to graph data structures and algorithms.'
      }
    ]
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    description: 'Memoization, tabulation, and optimization problems',
    category: 'advanced',
    prerequisites: ['graphs'],
    status: 'locked',
    progress: 0,
    problems: [
      {
        id: 'fibonacci',
        title: 'Fibonacci Numbers',
        difficulty: 'easy',
        description: 'Calculate fibonacci numbers efficiently',
        topicId: 'dynamic-programming'
      },
      {
        id: 'coin-change',
        title: 'Coin Change',
        difficulty: 'medium',
        description: 'Find minimum coins needed to make change',
        topicId: 'dynamic-programming'
      }
    ],
    resources: [
      {
        title: 'Dynamic Programming Patterns',
        type: 'article',
        content: 'Master common DP patterns and problem-solving techniques.'
      }
    ]
  },
  {
    id: 'advanced-algorithms',
    title: 'Advanced Algorithms',
    description: 'Advanced techniques like divide & conquer, greedy algorithms',
    category: 'advanced',
    prerequisites: ['dynamic-programming'],
    status: 'locked',
    progress: 0,
    problems: [
      {
        id: 'merge-intervals',
        title: 'Merge Intervals',
        difficulty: 'medium',
        description: 'Merge overlapping intervals in a list',
        topicId: 'advanced-algorithms'
      }
    ],
    resources: [
      {
        title: 'Advanced Algorithm Techniques',
        type: 'article',
        content: 'Explore sophisticated algorithmic approaches and optimizations.'
      }
    ]
  }
];

export function getRoadmapByLevel(level: string): RoadmapNode[] {
  const nodes = [...roadmapData];
  
  // Update node statuses based on user level
  if (level === 'basic') {
    // Only foundations available
    nodes.forEach(node => {
      if (node.category === 'foundations') {
        if (node.status === 'locked') node.status = 'available';
      }
    });
  } else if (level === 'intermediate') {
    // Foundations + some data structures
    nodes.forEach(node => {
      if (node.category === 'foundations' || 
          (node.category === 'dataStructures' && ['arrays-lists', 'hash-tables'].includes(node.id))) {
        if (node.status === 'locked') node.status = 'available';
      }
    });
  } else if (level === 'advanced') {
    // Most topics available
    nodes.forEach(node => {
      if (node.category !== 'advanced') {
        if (node.status === 'locked') node.status = 'available';
      }
    });
  }
  
  return nodes;
}
