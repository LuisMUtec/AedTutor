import { 
  type User, 
  type InsertUser,
  type UserProgress,
  type InsertUserProgress,
  type DiagnosticResponse,
  type InsertDiagnosticResponse,
  type TutorSession,
  type InsertTutorSession,
  type CodeSubmission,
  type InsertCodeSubmission
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;

  // User Progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getTopicProgress(userId: string, topicId: string): Promise<UserProgress | undefined>;
  upsertUserProgress(data: InsertUserProgress): Promise<UserProgress>;

  // Diagnostic Responses
  createDiagnosticResponse(data: InsertDiagnosticResponse): Promise<DiagnosticResponse>;
  getUserDiagnosticResponses(userId: string): Promise<DiagnosticResponse[]>;

  // Tutor Sessions
  getTutorSession(id: string): Promise<TutorSession | undefined>;
  getTutorSessionByUserAndProblem(userId: string, topicId: string, problemId: string): Promise<TutorSession | undefined>;
  createTutorSession(data: InsertTutorSession): Promise<TutorSession>;
  updateTutorSession(id: string, data: Partial<TutorSession>): Promise<TutorSession | undefined>;

  // Code Submissions
  createCodeSubmission(data: InsertCodeSubmission): Promise<CodeSubmission>;
  getCodeSubmissions(userId: string, problemId: string): Promise<CodeSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private userProgress: Map<string, UserProgress> = new Map();
  private diagnosticResponses: Map<string, DiagnosticResponse> = new Map();
  private tutorSessions: Map<string, TutorSession> = new Map();
  private codeSubmissions: Map<string, CodeSubmission> = new Map();

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...data };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(p => p.userId === userId);
  }

  async getTopicProgress(userId: string, topicId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values()).find(
      p => p.userId === userId && p.topicId === topicId
    );
  }

  async upsertUserProgress(data: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getTopicProgress(data.userId, data.topicId);
    
    if (existing) {
      const updated = { 
        ...existing, 
        ...data, 
        lastAccessed: new Date() 
      };
      this.userProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: UserProgress = { 
        ...data, 
        id, 
        lastAccessed: new Date() 
      };
      this.userProgress.set(id, progress);
      return progress;
    }
  }

  async createDiagnosticResponse(data: InsertDiagnosticResponse): Promise<DiagnosticResponse> {
    const id = randomUUID();
    const response: DiagnosticResponse = { 
      ...data, 
      id, 
      createdAt: new Date() 
    };
    this.diagnosticResponses.set(id, response);
    return response;
  }

  async getUserDiagnosticResponses(userId: string): Promise<DiagnosticResponse[]> {
    return Array.from(this.diagnosticResponses.values()).filter(r => r.userId === userId);
  }

  async getTutorSession(id: string): Promise<TutorSession | undefined> {
    return this.tutorSessions.get(id);
  }

  async getTutorSessionByUserAndProblem(userId: string, topicId: string, problemId: string): Promise<TutorSession | undefined> {
    return Array.from(this.tutorSessions.values()).find(
      s => s.userId === userId && s.topicId === topicId && s.problemId === problemId
    );
  }

  async createTutorSession(data: InsertTutorSession): Promise<TutorSession> {
    const id = randomUUID();
    const session: TutorSession = { 
      ...data, 
      id, 
      lastUpdated: new Date() 
    };
    this.tutorSessions.set(id, session);
    return session;
  }

  async updateTutorSession(id: string, data: Partial<TutorSession>): Promise<TutorSession | undefined> {
    const session = this.tutorSessions.get(id);
    if (!session) return undefined;
    
    const updated = { 
      ...session, 
      ...data, 
      lastUpdated: new Date() 
    };
    this.tutorSessions.set(id, updated);
    return updated;
  }

  async createCodeSubmission(data: InsertCodeSubmission): Promise<CodeSubmission> {
    const id = randomUUID();
    const submission: CodeSubmission = { 
      ...data, 
      id, 
      createdAt: new Date() 
    };
    this.codeSubmissions.set(id, submission);
    return submission;
  }

  async getCodeSubmissions(userId: string, problemId: string): Promise<CodeSubmission[]> {
    return Array.from(this.codeSubmissions.values()).filter(
      s => s.userId === userId && s.problemId === problemId
    );
  }
}

export const storage = new MemStorage();
