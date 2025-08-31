import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CodeEditor } from "@/components/code-editor";
import { getProblemData } from "@/data/problems";
import { roadmapData } from "@/data/roadmap-data";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Play, Lightbulb, CheckCircle, Clock, Lock } from "lucide-react";

export default function CodePractice() {
  const [, params] = useRoute("/code/:topicId/:problemId");
  const [, setLocation] = useLocation();
  const [userId] = useState(() => localStorage.getItem('userId') || 'user-' + Date.now());
  const [currentStep, setCurrentStep] = useState(1);
  const [code, setCode] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  
  if (!params) {
    setLocation('/roadmap');
    return null;
  }

  const { topicId, problemId } = params;
  const problemData = getProblemData(problemId);
  const topic = roadmapData.find(node => node.id === topicId);

  // Get scaffold template
  const { data: scaffold } = useQuery({
    queryKey: ['/api/scaffold', problemId],
    queryFn: async () => {
      const response = await apiRequest('POST', '/api/scaffold/start', { problemId });
      return response.json();
    },
    enabled: !!problemId
  });

  // Initialize code when scaffold loads
  useEffect(() => {
    if (scaffold?.code) {
      setCode(scaffold.code);
    }
  }, [scaffold]);

  const validateCode = useMutation({
    mutationFn: async (data: { step: number; code: string }) => {
      const response = await apiRequest('POST', '/api/scaffold/check', {
        userId,
        problemId,
        step: data.step,
        code: data.code
      });
      return response.json();
    },
    onSuccess: (result) => {
      // Update test results based on validation
      const newResults = [...testResults];
      if (result.passed) {
        newResults[currentStep - 1] = { passed: true, message: result.message };
        if (currentStep < (scaffold?.steps?.length || 0)) {
          setCurrentStep(currentStep + 1);
        }
      } else {
        newResults[currentStep - 1] = { passed: false, message: result.message };
      }
      setTestResults(newResults);
    }
  });

  if (!problemData || !topic) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Problem Not Found</h2>
            <Button onClick={() => setLocation('/roadmap')}>
              Back to Roadmap
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRunTests = () => {
    validateCode.mutate({ step: currentStep, code });
  };

  const currentStepData = scaffold?.steps?.find((step: any) => step.id === currentStep);
  const totalSteps = scaffold?.steps?.length || 0;
  const progress = ((currentStep - 1) / totalSteps) * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => setLocation(`/tutor/${topicId}/${problemId}`)}
          className="mb-4"
          data-testid="button-back-to-tutor"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Tutor
        </Button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">
              Code Practice: {problemData.title}
            </h1>
            <p className="text-muted-foreground">Fill in the blanks to complete the solution</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              Step {currentStep} of {totalSteps}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Code Editor Section */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Complete the Implementation</h3>
            <CodeEditor
              code={code}
              onChange={setCode}
              currentStep={currentStep}
              highlightBlank={currentStepData?.blank}
            />
            
            <div className="mt-4 flex space-x-2">
              <Button 
                onClick={handleRunTests}
                disabled={validateCode.isPending}
                data-testid="button-run-tests"
              >
                <Play className="mr-2 h-4 w-4" />
                Run Tests
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowHint(!showHint)}
                data-testid="button-toggle-hint"
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                Hint
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Test Results Section */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Test Results</h3>
            <div className="space-y-3">
              {scaffold?.steps?.map((step: any, index: number) => {
                const result = testResults[index];
                const isCurrentStep = index + 1 === currentStep;
                const isCompleted = result?.passed;
                const isLocked = index + 1 > currentStep;
                
                return (
                  <div
                    key={step.id}
                    className={`flex items-center justify-between p-3 rounded border ${
                      isCompleted
                        ? 'bg-green-50 border-green-200'
                        : isCurrentStep
                        ? 'bg-yellow-50 border-yellow-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                    data-testid={`test-step-${step.id}`}
                  >
                    <div>
                      <span className="text-sm font-medium">
                        Step {step.id}: {step.description}
                      </span>
                      {result?.message && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {result.message}
                        </div>
                      )}
                    </div>
                    <div>
                      {isCompleted && <CheckCircle className="h-5 w-5 text-green-600" />}
                      {isCurrentStep && !isCompleted && <Clock className="h-5 w-5 text-yellow-600" />}
                      {isLocked && <Lock className="h-5 w-5 text-gray-400" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hint Panel */}
            {showHint && currentStepData && (
              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 mb-1">
                      Hint for Step {currentStep}
                    </h4>
                    <p className="text-sm text-blue-800">{currentStepData.hint}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Progress Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="mb-4" />
          
          {currentStep > totalSteps && (
            <div className="text-center">
              <div className="text-green-600 font-semibold mb-2">
                🎉 Congratulations! You've completed the problem!
              </div>
              <Button 
                onClick={() => setLocation('/roadmap')}
                data-testid="button-back-to-roadmap-complete"
              >
                Back to Roadmap
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
