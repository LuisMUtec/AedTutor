import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  currentStep?: number;
  highlightBlank?: string;
}

export function CodeEditor({ code, onChange, currentStep, highlightBlank }: CodeEditorProps) {
  const [displayCode, setDisplayCode] = useState(code);

  useEffect(() => {
    setDisplayCode(code);
  }, [code]);

  const handleCodeChange = (value: string) => {
    setDisplayCode(value);
    onChange(value);
  };

  // Format code with syntax highlighting for blanks
  const formatCodeForDisplay = (codeText: string) => {
    if (!highlightBlank) return codeText;
    
    // Highlight the current blank that needs to be filled
    return codeText.replace(
      new RegExp(`___${highlightBlank}___`, 'g'),
      `<mark class="bg-primary/20 px-2 py-1 rounded border-2 border-primary">___${highlightBlank}___</mark>`
    );
  };

  return (
    <div className="relative">
      {/* Display formatted code (read-only for visualization) */}
      <div className="code-editor rounded-lg p-4 text-sm font-mono mb-4 min-h-[300px] relative">
        <pre 
          className="text-foreground whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: formatCodeForDisplay(displayCode) }}
        />
      </div>
      
      {/* Editable textarea (hidden but functional) */}
      <Textarea
        value={displayCode}
        onChange={(e) => handleCodeChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 font-mono text-sm resize-none"
        placeholder="Write your code here..."
        data-testid="code-textarea"
      />
      
      {currentStep && (
        <div className="text-xs text-muted-foreground mt-2">
          Step {currentStep}: {highlightBlank ? `Fill in ___${highlightBlank}___` : 'Complete this step'}
        </div>
      )}
    </div>
  );
}
