import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SocraticChat } from "@/components/socratic-chat";
import { getProblemData } from "@/data/problems";
import { roadmapData } from "@/data/roadmap-data";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Bot, User } from "lucide-react";

interface TutorSessionData {
  id: string;
  currentState: string;
  messages: any[];
  stateProgress: any;
  completed: boolean;
}

export default function Tutor() {
  const [, params] = useRoute("/tutor/:topicId/:problemId");
  const [, setLocation] = useLocation();
  const [userId] = useState(() => localStorage.getItem('userId') || 'user-' + Date.now());
  
  if (!params) {
    setLocation('/roadmap');
    return null;
  }

  const { topicId, problemId } = params;
  const problemData = getProblemData(problemId);
  const topic = roadmapData.find(node => node.id === topicId);

  // Start or get existing session
  const { data: session, refetch } = useQuery({
    queryKey: ['/api/tutor/session', userId, topicId, problemId],
    queryFn: async () => {
      const response = await apiRequest('POST', '/api/tutor/start', {
        userId,
        topicId,
        problemId
      });
      return response.json();
    }
  });

  const sendMessage = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest('POST', '/api/tutor/next', {
        sessionId: session?.id,
        userMessage: message
      });
      return response.json();
    },
    onSuccess: () => {
      refetch();
    }
  });

  if (!problemData || !topic) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Problem Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The requested problem could not be found.
            </p>
            <Button onClick={() => setLocation('/roadmap')}>
              Back to Roadmap
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stateLabels = {
    understanding: 'Understanding',
    strategy: 'Strategy',
    walkthrough: 'Walkthrough',
    complexity: 'Complexity',
    readiness_check: 'Readiness Check'
  };

  const states = Object.keys(stateLabels);
  const currentStateIndex = states.indexOf(session?.currentState || 'understanding');

  const handleComplete = () => {
    if (session?.completed) {
      setLocation(`/code/${topicId}/${problemId}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => setLocation('/roadmap')}
          className="mb-4"
          data-testid="button-back-to-roadmap"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Roadmap
        </Button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">
              Socratic Tutor: {topic.title}
            </h1>
            <p className="text-muted-foreground">Problem: {problemData.title}</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
              {stateLabels[session?.currentState as keyof typeof stateLabels] || 'Loading...'}
            </div>
          </div>
        </div>
      </div>

      {/* Problem Description */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-2">Problem Description</h3>
          <div className="whitespace-pre-line text-sm text-muted-foreground">
            {problemData.description}
          </div>
        </CardContent>
      </Card>

      {/* Chat Interface */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <SocraticChat
            session={session}
            onSendMessage={sendMessage.mutate}
            isLoading={sendMessage.isPending}
          />
        </CardContent>
      </Card>

      {/* Progress Indicators */}
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-between items-center text-sm mb-4">
            <div className="flex space-x-4">
              {states.map((state, index) => (
                <span
                  key={state}
                  className={`flex items-center ${
                    index < currentStateIndex
                      ? 'text-green-600'
                      : index === currentStateIndex
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                  data-testid={`progress-${state}`}
                >
                  {index < currentStateIndex && (
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                  {index === currentStateIndex && (
                    <ArrowLeft className="w-4 h-4 mr-1 rotate-180" />
                  )}
                  {stateLabels[state as keyof typeof stateLabels]}
                </span>
              ))}
            </div>
            <span className="text-muted-foreground">
              {currentStateIndex + 1}/5 stages complete
            </span>
          </div>

          {session?.completed && (
            <div className="text-center">
              <Button onClick={handleComplete} size="lg" data-testid="button-start-coding">
                Ready to Code! Start Implementation
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
