export interface ProblemData {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topicId: string;
  scaffoldTemplate?: CodeScaffold;
}

export interface CodeScaffold {
  language: string;
  code: string;
  steps: ScaffoldStep[];
  testCases: TestCase[];
}

export interface ScaffoldStep {
  id: number;
  description: string;
  blank: string;
  hint: string;
  solution: string;
}

export interface TestCase {
  input: any[];
  expected: any;
  description: string;
}

export const problemsData: Record<string, ProblemData> = {
  'two-sum': {
    id: 'two-sum',
    title: 'Two Sum',
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

Example:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].`,
    difficulty: 'easy',
    topicId: 'hash-tables',
    scaffoldTemplate: {
      language: 'python',
      code: `def two_sum(nums, target):
    # Step 1: Create a hash map to store numbers and indices
    num_map = {}
    
    # Step 2: Iterate through the array
    for i, num in enumerate(nums):
        # TODO: Calculate what number we need to find
        complement = ___BLANK1___
        
        # Step 3: Check if complement exists in hash map
        if complement in num_map:
            # TODO: Return the indices
            return [___BLANK2___, ___BLANK3___]
        
        # Step 4: Store current number and index
        num_map[num] = i
    
    return []`,
      steps: [
        {
          id: 1,
          description: "Calculate the complement",
          blank: "BLANK1",
          hint: "What number do we need to find? (target - current number)",
          solution: "target - num"
        },
        {
          id: 2,
          description: "Return the complement's index",
          blank: "BLANK2",
          hint: "Index of the complement from hash map",
          solution: "num_map[complement]"
        },
        {
          id: 3,
          description: "Return the current index",
          blank: "BLANK3",
          hint: "Current loop index",
          solution: "i"
        }
      ],
      testCases: [
        {
          input: [[2, 7, 11, 15], 9],
          expected: [0, 1],
          description: "Basic case: [2,7,11,15], target=9"
        },
        {
          input: [[3, 2, 4], 6],
          expected: [1, 2],
          description: "Different indices: [3,2,4], target=6"
        },
        {
          input: [[3, 3], 6],
          expected: [0, 1],
          description: "Duplicate numbers: [3,3], target=6"
        }
      ]
    }
  },
  'group-anagrams': {
    id: 'group-anagrams',
    title: 'Group Anagrams',
    description: `Given an array of strings strs, group the anagrams together. You can return the answer in any order.

An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

Example:
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]`,
    difficulty: 'medium',
    topicId: 'hash-tables'
  },
  'valid-parentheses': {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

Example:
Input: s = "()[]{}"
Output: true`,
    difficulty: 'easy',
    topicId: 'stacks-queues'
  }
};

export function getProblemData(problemId: string): ProblemData | undefined {
  return problemsData[problemId];
}
