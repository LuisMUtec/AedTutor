import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema,
  insertDiagnosticResponseSchema,
  insertTutorSessionSchema,
  insertCodeSubmissionSchema
} from "@shared/schema";
import { z } from "zod";

// Diagnostic scoring logic
function calculateDiagnosticScore(responses: any[]): { score: number; level: string; breakdown: any } {
  let totalScore = 0;
  const categories = {
    bigO: { score: 0, total: 0 },
    dataStructures: { score: 0, total: 0 },
    algorithms: { score: 0, total: 0 },
    complexity: { score: 0, total: 0 }
  };

  responses.forEach(response => {
    if (response.isCorrect) {
      totalScore += 1;
      // Categorize based on question ID patterns
      if (response.questionId.includes('bigO')) {
        categories.bigO.score += 1;
      } else if (response.questionId.includes('ds')) {
        categories.dataStructures.score += 1;
      } else if (response.questionId.includes('algo')) {
        categories.algorithms.score += 1;
      } else if (response.questionId.includes('complexity')) {
        categories.complexity.score += 1;
      }
    }
    
    // Count total questions per category
    if (response.questionId.includes('bigO')) {
      categories.bigO.total += 1;
    } else if (response.questionId.includes('ds')) {
      categories.dataStructures.total += 1;
    } else if (response.questionId.includes('algo')) {
      categories.algorithms.total += 1;
    } else if (response.questionId.includes('complexity')) {
      categories.complexity.total += 1;
    }
  });

  const percentage = Math.round((totalScore / responses.length) * 100);
  
  let level: string;
  if (percentage <= 40) {
    level = 'basic';
  } else if (percentage <= 75) {
    level = 'intermediate';
  } else {
    level = 'advanced';
  }

  return { score: percentage, level, breakdown: categories };
}

// Socratic tutoring logic
function generateSocraticResponse(state: string, userResponse: string, stateProgress: any): any {
  const responses = {
    understanding: [
      "Great! Now, what do you think would happen if the input array was empty?",
      "Can you tell me what constraints we need to consider for this problem?",
      "What would be the expected output format based on the problem description?"
    ],
    strategy: [
      "Excellent thinking! What data structure would allow us to check if an element exists in O(1) time?",
      "Why would a hash map be more efficient than a linear search in this case?",
      "Can you think of the trade-offs between time and space complexity here?"
    ],
    walkthrough: [
      "Perfect! Now let's trace through the example step by step. What happens in the first iteration?",
      "What values are stored in our hash map after processing the first element?",
      "How does our algorithm know when it has found the answer?"
    ],
    complexity: [
      "Good analysis! What is the space complexity of this approach?",
      "If we doubled the size of the input array, how would that affect our runtime?",
      "Can you compare this to the brute force approach in terms of efficiency?"
    ],
    readiness_check: [
      "Do you understand why we use a hash map instead of a list for lookups?",
      "Can you explain the time complexity of each operation in our solution?",
      "Are you ready to implement this solution step by step?"
    ]
  };

  const stateResponses = responses[state as keyof typeof responses] || responses.understanding;
  const responseIndex = (stateProgress[state] || 0) % stateResponses.length;
  
  return {
    message: stateResponses[responseIndex],
    nextState: getNextState(state, stateProgress),
    progress: updateStateProgress(state, stateProgress)
  };
}

function getNextState(currentState: string, stateProgress: any): string {
  const states = ['understanding', 'strategy', 'walkthrough', 'complexity', 'readiness_check'];
  const currentIndex = states.indexOf(currentState);
  const currentProgress = stateProgress[currentState] || 0;
  
  // Move to next state after 2-3 exchanges in current state
  if (currentProgress >= 2 && currentIndex < states.length - 1) {
    return states[currentIndex + 1];
  }
  
  return currentState;
}

function updateStateProgress(state: string, stateProgress: any): any {
  return {
    ...stateProgress,
    [state]: (stateProgress[state] || 0) + 1
  };
}

// Code validation logic
function validateCodeStep(code: string, step: number, problemId: string): { passed: boolean; message: string } {
  // Simple validation based on step and problem
  if (problemId === 'two-sum') {
    switch (step) {
      case 1:
        return {
          passed: code.includes('target - num') || code.includes('target-num'),
          message: code.includes('target - num') ? 'Correct! You calculated the complement.' : 'Make sure to calculate what number you need to find (target - current number).'
        };
      case 2:
        return {
          passed: code.includes('num_map[complement]') && code.includes('i'),
          message: code.includes('num_map[complement]') && code.includes('i') ? 'Perfect! You returned the correct indices.' : 'Remember to return the index of the complement and the current index.'
        };
      default:
        return { passed: true, message: 'Step completed!' };
    }
  }
  
  return { passed: true, message: 'Code validated successfully!' };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Create or get user (simplified - in real app would have proper auth)
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByUsername(userData.username);
      
      if (existingUser) {
        res.json(existingUser);
      } else {
        const user = await storage.createUser(userData);
        res.json(user);
      }
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Diagnostic assessment endpoints
  app.post("/api/diagnostic/score", async (req, res) => {
    try {
      const { userId, responses } = req.body;
      
      // Save individual responses
      for (const response of responses) {
        await storage.createDiagnosticResponse({
          userId,
          questionId: response.questionId,
          answer: response.answer,
          isCorrect: response.isCorrect
        });
      }

      // Calculate score and level
      const result = calculateDiagnosticScore(responses);
      
      // Update user with level and score
      await storage.updateUser(userId, {
        level: result.level as any,
        diagnosticScore: result.score
      });

      res.json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to process diagnostic" });
    }
  });

  // Progress endpoints
  app.get("/api/progress/:userId", async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.params.userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.post("/api/progress", async (req, res) => {
    try {
      const progressData = req.body;
      const progress = await storage.upsertUserProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ error: "Failed to update progress" });
    }
  });

  // Socratic tutor endpoints
  app.post("/api/tutor/start", async (req, res) => {
    try {
      const { userId, topicId, problemId } = req.body;
      
      // Check for existing session
      let session = await storage.getTutorSessionByUserAndProblem(userId, topicId, problemId);
      
      if (!session) {
        session = await storage.createTutorSession({
          userId,
          topicId,
          problemId,
          currentState: 'understanding',
          messages: [],
          stateProgress: {},
          completed: false
        });
      }

      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Failed to start tutor session" });
    }
  });

  app.post("/api/tutor/next", async (req, res) => {
    try {
      const { sessionId, userMessage } = req.body;
      
      const session = await storage.getTutorSession(sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      // Generate Socratic response
      const socraticResponse = generateSocraticResponse(
        session.currentState,
        userMessage,
        session.stateProgress as any
      );

      // Update session
      const updatedMessages = [
        ...(session.messages as any[]),
        { type: 'user', content: userMessage, timestamp: new Date() },
        { type: 'tutor', content: socraticResponse.message, timestamp: new Date() }
      ];

      const updatedSession = await storage.updateTutorSession(sessionId, {
        messages: updatedMessages,
        currentState: socraticResponse.nextState,
        stateProgress: socraticResponse.progress,
        completed: socraticResponse.nextState === 'readiness_check' && 
                   (socraticResponse.progress.readiness_check || 0) >= 3
      });

      res.json({
        session: updatedSession,
        tutorResponse: socraticResponse.message
      });
    } catch (error) {
      res.status(400).json({ error: "Failed to process tutor interaction" });
    }
  });

  // Code scaffold endpoints
  app.post("/api/scaffold/start", async (req, res) => {
    try {
      const { problemId } = req.body;
      
      // Return scaffolding template based on problem
      const templates = {
        'two-sum': {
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
            { id: 1, description: "Calculate the complement", blank: "BLANK1", hint: "What number do we need to find? (target - current number)" },
            { id: 2, description: "Return the correct indices", blank: "BLANK2", hint: "Index of the complement from hash map" },
            { id: 3, description: "Return the current index", blank: "BLANK3", hint: "Current loop index" }
          ]
        }
      };

      const template = templates[problemId as keyof typeof templates];
      if (!template) {
        return res.status(404).json({ error: "Problem template not found" });
      }

      res.json(template);
    } catch (error) {
      res.status(400).json({ error: "Failed to get scaffold template" });
    }
  });

  app.post("/api/scaffold/check", async (req, res) => {
    try {
      const { userId, problemId, step, code } = req.body;
      
      const result = validateCodeStep(code, step, problemId);
      
      // Save submission
      await storage.createCodeSubmission({
        userId,
        problemId,
        step,
        code,
        passed: result.passed
      });

      res.json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to validate code" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
