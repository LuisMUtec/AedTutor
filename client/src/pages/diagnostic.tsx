import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/progress-ring";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { diagnosticQuestions } from "@/data/diagnostic-questions";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";

interface DiagnosticResponse {
  questionId: string;
  answer: string;
  isCorrect: boolean;
}

export default function Diagnostic() {
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<DiagnosticResponse[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [userId] = useState(() => localStorage.getItem('userId') || 'user-' + Date.now());

  const submitDiagnostic = useMutation({
    mutationFn: async (data: { userId: string; responses: DiagnosticResponse[] }) => {
      const response = await apiRequest('POST', '/api/diagnostic/score', data);
      return response.json();
    },
    onSuccess: (data) => {
      setResults(data);
      setShowResults(true);
      localStorage.setItem('userId', userId);
      localStorage.setItem('userLevel', data.level);
      localStorage.setItem('diagnosticScore', data.score.toString());
    }
  });

  const currentQ = diagnosticQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / diagnosticQuestions.length) * 100;

  const handleAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect = parseInt(selectedAnswer) === currentQ.correctAnswer;
    const newResponse: DiagnosticResponse = {
      questionId: currentQ.id,
      answer: selectedAnswer,
      isCorrect
    };

    const newResponses = [...responses, newResponse];
    setResponses(newResponses);
    setSelectedAnswer("");

    if (currentQuestion === diagnosticQuestions.length - 1) {
      // Submit diagnostic
      submitDiagnostic.mutate({ userId, responses: newResponses });
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      // Remove the last response
      setResponses(responses.slice(0, -1));
    }
  };

  if (showResults && results) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <Trophy className="h-4 w-4" />
                <span className="font-semibold">Assessment Complete</span>
              </div>
              <h2 className="text-3xl font-bold mb-2">
                You're at <span className="text-primary capitalize">{results.level}</span> Level
              </h2>
              <p className="text-muted-foreground">
                Score: {results.score}/100 - {results.level === 'basic' ? 'Great start! Focus on fundamentals' : 
                results.level === 'intermediate' ? 'Solid foundation with room to grow' : 
                'Excellent! Ready for advanced topics'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">
                  {results.breakdown.dataStructures.score}/{results.breakdown.dataStructures.total}
                </div>
                <div className="text-sm text-muted-foreground">Data Structures</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">
                  {results.breakdown.algorithms.score}/{results.breakdown.algorithms.total}
                </div>
                <div className="text-sm text-muted-foreground">Algorithms</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">
                  {results.breakdown.complexity.score}/{results.breakdown.complexity.total}
                </div>
                <div className="text-sm text-muted-foreground">Complexity</div>
              </div>
            </div>

            <div className="text-center">
              <Button 
                size="lg" 
                onClick={() => setLocation('/roadmap')}
                data-testid="button-view-roadmap"
              >
                <ArrowRight className="mr-2 h-4 w-4" />
                View Your Learning Roadmap
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card>
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Diagnostic Assessment</h2>
              <p className="text-muted-foreground">
                Answer {diagnosticQuestions.length} questions to determine your current level
              </p>
            </div>
            <div className="hidden sm:block">
              <ProgressRing value={progress} size={64} />
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {diagnosticQuestions.length}
              </span>
              <span className="text-sm font-medium text-primary capitalize">
                {currentQ.category.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </div>
            
            <h3 className="text-lg font-semibold mb-4" data-testid="question-text">
              {currentQ.question}
            </h3>
            
            <RadioGroup 
              value={selectedAnswer} 
              onValueChange={setSelectedAnswer}
              className="space-y-3"
            >
              {currentQ.options.map((option, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-background transition-colors"
                >
                  <RadioGroupItem 
                    value={index.toString()} 
                    id={`option-${index}`}
                    data-testid={`radio-option-${index}`}
                  />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="cursor-pointer flex-1"
                    data-testid={`label-option-${index}`}
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              data-testid="button-previous"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button 
              onClick={handleAnswer}
              disabled={!selectedAnswer || submitDiagnostic.isPending}
              data-testid="button-next"
            >
              {currentQuestion === diagnosticQuestions.length - 1 ? 'Submit' : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
