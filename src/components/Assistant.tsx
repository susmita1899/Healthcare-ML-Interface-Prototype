import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  Lightbulb, 
  HelpCircle,
  Mic,
  FileText,
  Zap
} from 'lucide-react';

interface AssistantProps {
  activeTab: string;
}

interface Message {
  id: string;
  type: 'user' | 'assistant' | 'recommendation';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AutoRecommendation {
  id: string;
  title: string;
  content: string;
  action?: string;
  priority: 'high' | 'medium' | 'low';
}

export function Assistant({ activeTab }: AssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your ML Assistant with Auto Recommendations. I'll proactively suggest next steps and help you build pipelines efficiently. How can I assist you today?",
      timestamp: new Date(Date.now() - 60000),
      suggestions: [
        "Help me choose an ML model",
        "Explain these results", 
        "Set up data preprocessing",
        "Generate a report template"
      ]
    }
  ]);

  const [autoRecommendations, setAutoRecommendations] = useState<AutoRecommendation[]>([
    {
      id: 'rec-1',
      title: 'Ready to Build Pipeline',
      content: 'You have patient data uploaded. Consider building an ML pipeline for cardiac risk assessment.',
      action: 'Start Pipeline Builder',
      priority: 'high'
    },
    {
      id: 'rec-2', 
      title: 'Data Quality Check',
      content: 'Your ECG data looks good, but consider adding more lab results for better accuracy.',
      priority: 'medium'
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isVoiceMode, setIsVoiceMode] = useState(false);

  // Simulate auto recommendations based on tab context
  const contextualRecommendations = {
    'patient-data': [
      {
        id: 'rec-data-1',
        title: 'Complete Data Collection',
        content: 'Upload additional biosignal data (EEG, EMG) to improve ML model accuracy.',
        action: 'Upload More Data',
        priority: 'medium' as const
      }
    ],
    'pipeline-builder': [
      {
        id: 'rec-pipeline-1',
        title: 'Model Ready to Run',
        content: 'Your cardiac risk model is configured and ready. Run the pipeline to get predictions.',
        action: 'Run Pipeline',
        priority: 'high' as const
      }
    ],
    'results': [
      {
        id: 'rec-results-1',
        title: 'Share Results',
        content: 'High confidence results (87%) are ready to share with the cardiology team.',
        action: 'Share with Team',
        priority: 'high' as const
      }
    ]
  };

  // Update recommendations based on active tab
  React.useEffect(() => {
    const newRecs = contextualRecommendations[activeTab as keyof typeof contextualRecommendations] || [];
    setAutoRecommendations(newRecs);
  }, [activeTab]);

  const contextualHelp = {
    'patient-data': [
      {
        title: "Data Upload Tips",
        content: "Upload imaging files in DICOM format for automatic categorization. Lab results work best in CSV or HL7 format.",
        priority: "high"
      },
      {
        title: "Patient Participation",
        content: "Enable patient pre-visit forms to collect symptoms and history in their own words before appointments.",
        priority: "medium"
      }
    ],
    'pipeline-builder': [
      {
        title: "Model Selection",
        content: "For cardiac analysis with ECG + lab data, try the Cardiac Risk Assessment model (92% accuracy, beginner-friendly).",
        priority: "high"
      },
      {
        title: "Data Requirements",
        content: "Ensure you have at least 2 data sources selected for reliable predictions. More diverse data improves accuracy.",
        priority: "medium"
      }
    ],
    'results': [
      {
        title: "Interpreting Confidence",
        content: "Confidence scores above 85% are generally reliable. Lower scores may need additional data or expert review.",
        priority: "high"
      },
      {
        title: "Sharing Results",
        content: "Use department connectors to share results. Cardiology gets full data, Primary Care gets summaries.",
        priority: "medium"
      }
    ]
  };

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate assistant response based on context
    setTimeout(() => {
      let assistantResponse = "";
      let suggestions: string[] = [];

      if (currentMessage.toLowerCase().includes('model') || currentMessage.toLowerCase().includes('choose')) {
        assistantResponse = "Based on your current data (ECG + Lab Results), I recommend the Cardiac Risk Assessment model. It's designed for beginners, has 92% accuracy, and works well with biosignal and lab data combinations. Would you like me to set this up for you?";
        suggestions = ["Yes, set up cardiac model", "Show me other options", "Explain model parameters"];
      } else if (currentMessage.toLowerCase().includes('help') || currentMessage.toLowerCase().includes('stuck')) {
        assistantResponse = "I see you might need guidance! Let me help you with the next step. If you're building a pipeline, make sure you have: 1) Selected your data sources, 2) Chosen an appropriate model, 3) Configured preprocessing settings. Which step would you like help with?";
        suggestions = ["Help with data selection", "Explain model options", "Configure preprocessing"];
      } else if (currentMessage.toLowerCase().includes('results') || currentMessage.toLowerCase().includes('interpret')) {
        assistantResponse = "I can help interpret your results! The confidence score shows how certain the model is about its prediction. Risk factors are ranked by their contribution to the final score. Would you like me to explain any specific part of the analysis?";
        suggestions = ["Explain confidence scores", "Risk factor analysis", "Generate report"];
      } else {
        assistantResponse = "I'm here to help with your ML pipeline! I can assist with data upload, model selection, result interpretation, or generating reports. What specific task would you like help with?";
        suggestions = ["Upload patient data", "Choose ML model", "Interpret results", "Create report"];
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: assistantResponse,
        timestamp: new Date(),
        suggestions
      };

      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);

    setCurrentMessage('');
  };

  // Add auto recommendation as message
  const addRecommendationMessage = (title: string, content: string) => {
    const recMessage: Message = {
      id: Date.now().toString(),
      type: 'recommendation',
      content: `${title}: ${content}`,
      timestamp: new Date(),
      suggestions: ['Tell me more', 'Take action', 'Dismiss']
    };
    setMessages(prev => [...prev, recMessage]);
  };

  // Simulate auto recommendations appearing in chat
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (activeTab === 'pipeline-builder') {
        addRecommendationMessage(
          'Smart Suggestion',
          'I noticed you have ECG and lab data selected. The Cardiac Risk Assessment model would be perfect for this combination!'
        );
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleSuggestionClick = (suggestion: string) => {
    setCurrentMessage(suggestion);
    handleSendMessage();
  };

  const handleVoiceInput = () => {
    setIsVoiceMode(!isVoiceMode);
    if (!isVoiceMode) {
      // Simulate voice recognition
      setTimeout(() => {
        setCurrentMessage("I need help choosing the right model for my patient data");
        setIsVoiceMode(false);
      }, 2000);
    }
  };



  const currentHelp = contextualHelp[activeTab as keyof typeof contextualHelp] || [];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Assistant Header */}
      <div className="flex-shrink-0 p-4 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-teal-600" />
          </div>
          <div>
            <h3 className="font-medium">ML Assistant</h3>
            <p className="text-xs text-slate-600">With Auto Recommendations</p>
          </div>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="space-y-0">
            {/* Auto Recommendations */}
            {autoRecommendations.length > 0 && (
              <div className="p-4 border-b border-slate-200">
                <h4 className="text-sm font-medium text-slate-900 mb-3 flex items-center">
                  <Zap className="w-4 h-4 mr-1 text-teal-600" />
                  Auto Recommendations
                </h4>
                <div className="space-y-2">
                  {autoRecommendations.map((rec) => (
                    <Card key={rec.id} className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h5 className="text-sm font-medium text-teal-900">{rec.title}</h5>
                            <p className="text-xs text-teal-700 mt-1">{rec.content}</p>
                            {rec.action && (
                              <Button size="sm" className="mt-2 h-6 text-xs">
                                {rec.action}
                              </Button>
                            )}
                          </div>
                          <Badge 
                            variant={rec.priority === 'high' ? 'destructive' : 'secondary'}
                            className="text-xs ml-2"
                          >
                            {rec.priority}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Contextual Help Cards */}
            {currentHelp.length > 0 && (
              <div className="p-4 border-b border-slate-200">
                <h4 className="text-sm font-medium text-slate-900 mb-3 flex items-center">
                  <Lightbulb className="w-4 h-4 mr-1 text-teal-600" />
                  Quick Help
                </h4>
                <div className="space-y-2">
                  {currentHelp.map((help, index) => (
                    <Card key={index} className="bg-slate-50 border-slate-200">
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h5 className="text-sm font-medium text-slate-900">{help.title}</h5>
                            <p className="text-xs text-slate-600 mt-1">{help.content}</p>
                          </div>
                          <Badge 
                            variant={help.priority === 'high' ? 'destructive' : 'secondary'}
                            className="text-xs ml-2"
                          >
                            {help.priority}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Messages */}
            <div className="p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' 
                        ? 'bg-blue-100 text-blue-600' 
                        : message.type === 'recommendation'
                        ? 'bg-purple-100 text-purple-600'
                        : 'bg-teal-100 text-teal-600'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : message.type === 'recommendation' ? (
                        <Zap className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    <div className={`flex-1 min-w-0 ${message.type === 'user' ? 'text-right' : ''}`}>
                      <div className={`inline-block p-3 rounded-lg max-w-[85%] ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : message.type === 'recommendation'
                          ? 'bg-purple-100 text-purple-900 border border-purple-200'
                          : 'bg-slate-100 text-slate-900'
                      }`}>
                        <p className="text-sm break-words">{message.content}</p>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      
                      {message.suggestions && message.suggestions.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {message.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="text-xs h-7 mr-1 mb-1"
                              onClick={() => handleSuggestionClick(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Bottom Section - Quick Actions & Input */}
      <div className="flex-shrink-0 p-4 border-t border-slate-200 bg-white">
        <div className="grid grid-cols-2 gap-2 mb-4">
          <Button variant="outline" size="sm" className="text-xs">
            <FileText className="w-3 h-3 mr-1" />
            Generate Report
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <Zap className="w-3 h-3 mr-1" />
            Auto-Configure
          </Button>
        </div>

        {/* Message Input */}
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Input
              placeholder={isVoiceMode ? "Listening..." : "Ask me anything..."}
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isVoiceMode}
              className="pr-10"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1 h-6 w-6 p-0"
              onClick={handleVoiceInput}
            >
              <Mic className={`w-3 h-3 ${isVoiceMode ? 'text-red-500' : 'text-slate-400'}`} />
            </Button>
          </div>
          <Button 
            size="sm" 
            onClick={handleSendMessage}
            disabled={!currentMessage.trim() || isVoiceMode}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        {isVoiceMode && (
          <p className="text-xs text-red-600 mt-1 flex items-center">
            <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
            Voice input active - speak now
          </p>
        )}
      </div>
    </div>
  );
}