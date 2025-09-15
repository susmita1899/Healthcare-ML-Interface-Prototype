import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

import { 
  PlayCircle, 
  Settings, 
  Database, 
  Brain, 
  BarChart, 
  CheckCircle, 
  AlertCircle,
  ArrowRight,
  Zap,
  HelpCircle
} from 'lucide-react';

export function PipelineBuilder() {
  const [selectedData, setSelectedData] = useState<string[]>(['ecg-data', 'lab-results']);
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [pipelineStep, setPipelineStep] = useState(1);
  const [isBuilding, setIsBuilding] = useState(false);
  const [showModelHelp, setShowModelHelp] = useState(false);

  const availableData = [
    { id: 'ecg-data', name: 'ECG Recordings', type: 'Biosignal', status: 'ready', size: '2.4 MB' },
    { id: 'chest-xray', name: 'Chest X-Ray', type: 'Imaging', status: 'ready', size: '45 MB' },
    { id: 'lab-results', name: 'Blood Work Panel', type: 'Lab Data', status: 'ready', size: '0.2 MB' },
    { id: 'patient-history', name: 'Medical History', type: 'Text', status: 'processing', size: '1.1 MB' },
    { id: 'mri-scan', name: 'Brain MRI', type: 'Imaging', status: 'pending', size: '120 MB' },
  ];

  const modelOptions = [
    { 
      id: 'cardiac-risk', 
      name: 'Cardiac Risk Assessment', 
      description: 'Predicts cardiovascular events using ECG and lab data',
      complexity: 'Beginner',
      accuracy: '92%'
    },
    { 
      id: 'diagnostic-imaging', 
      name: 'Diagnostic Imaging Analysis', 
      description: 'Detects abnormalities in medical images',
      complexity: 'Intermediate',
      accuracy: '87%'
    },
    { 
      id: 'treatment-recommendation', 
      name: 'Treatment Recommendation', 
      description: 'Suggests treatment plans based on patient data',
      complexity: 'Advanced',
      accuracy: '89%'
    },
  ];

  const pipelineSteps = [
    { step: 1, name: 'Select Data', icon: Database, status: 'completed' },
    { step: 2, name: 'Choose Model', icon: Brain, status: selectedModel ? 'completed' : 'current' },
    { step: 3, name: 'Configure', icon: Settings, status: selectedModel ? 'current' : 'pending' },
    { step: 4, name: 'Run Pipeline', icon: PlayCircle, status: 'pending' },
    { step: 5, name: 'View Results', icon: BarChart, status: 'pending' },
  ];

  const handleBuildPipeline = () => {
    setIsBuilding(true);
    setPipelineStep(4);
    setTimeout(() => {
      setIsBuilding(false);
      setPipelineStep(5);
    }, 3000);
  };



  return (
    <div className="h-full p-6 overflow-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Pipeline Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-teal-600" />
              <span>ML Pipeline Builder</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-6">
              {pipelineSteps.map((step, index) => (
                <div key={step.step} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step.status === 'completed' 
                      ? 'bg-teal-100 border-teal-500 text-teal-700'
                      : step.status === 'current'
                      ? 'bg-blue-100 border-blue-500 text-blue-700'
                      : 'bg-slate-100 border-slate-300 text-slate-500'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <div className="ml-3 text-sm">
                    <p className={`font-medium ${
                      step.status === 'completed' ? 'text-teal-700' :
                      step.status === 'current' ? 'text-blue-700' : 'text-slate-500'
                    }`}>
                      {step.name}
                    </p>
                  </div>
                  {index < pipelineSteps.length - 1 && (
                    <ArrowRight className="w-4 h-4 mx-4 text-slate-400" />
                  )}
                </div>
              ))}
            </div>
            
            {isBuilding && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Building pipeline...</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Auto Recommendations */}
        {!selectedModel && selectedData.length > 0 && (
          <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-teal-600" />
                <span>Auto Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-teal-900">Recommended Model</h4>
                  <p className="text-sm text-teal-700">
                    Based on your selected data (ECG + Lab Results), we recommend the <strong>Cardiac Risk Assessment</strong> model.
                  </p>
                  <Button 
                    size="sm" 
                    onClick={() => setSelectedModel('cardiac-risk')}
                    className="mt-2"
                  >
                    Use Recommended Model
                  </Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-slate-900">Next Steps</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Model accuracy: 92% (Beginner-friendly)</li>
                    <li>• Perfect for ECG + Lab combinations</li>
                    <li>• Auto-configured preprocessing included</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-12 gap-6">
          {/* Data Selection */}
          <div className="col-span-6">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="w-5 h-5 text-teal-600" />
                  <span>Available Data Sources</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {availableData.map((data) => (
                    <div
                      key={data.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedData.includes(data.id)
                          ? 'bg-teal-50 border-teal-200'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      } ${data.status === 'pending' ? 'opacity-50' : ''}`}
                      onClick={() => {
                        if (data.status === 'ready') {
                          setSelectedData(prev => 
                            prev.includes(data.id) 
                              ? prev.filter(id => id !== data.id)
                              : [...prev, data.id]
                          );
                        }
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{data.name}</p>
                          <p className="text-sm text-slate-600">{data.type} • {data.size}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={
                              data.status === 'ready' ? 'secondary' :
                              data.status === 'processing' ? 'outline' : 'destructive'
                            }
                          >
                            {data.status}
                          </Badge>
                          {selectedData.includes(data.id) && (
                            <CheckCircle className="w-5 h-5 text-teal-600" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Model Selection */}
          <div className="col-span-6">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-teal-600" />
                    <span>ML Model Selection</span>
                  </div>
                  {!selectedModel && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowModelHelp(!showModelHelp)}
                    >
                      <HelpCircle className="w-4 h-4" />
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose an ML model..." />
                    </SelectTrigger>
                    <SelectContent>
                      {modelOptions.map((model) => (
                        <SelectItem key={model.id} value={model.id}>
                          {model.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {selectedModel && (
                    <div className="space-y-3">
                      {modelOptions
                        .filter(model => model.id === selectedModel)
                        .map((model) => (
                          <Card key={model.id} className="bg-teal-50 border-teal-200">
                            <CardContent className="p-4">
                              <h4 className="font-medium text-teal-900">{model.name}</h4>
                              <p className="text-sm text-teal-700 mt-1">{model.description}</p>
                              <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center space-x-4">
                                  <div>
                                    <span className="text-xs text-teal-600">Complexity</span>
                                    <p className="text-sm font-medium">{model.complexity}</p>
                                  </div>
                                  <div>
                                    <span className="text-xs text-teal-600">Accuracy</span>
                                    <p className="text-sm font-medium">{model.accuracy}</p>
                                  </div>
                                </div>
                                <Badge variant="secondary">
                                  Recommended
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  )}

                  {showModelHelp && (
                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-2">
                          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-blue-900">Model Selection Help</h4>
                            <p className="text-sm text-blue-700 mt-1">
                              Based on your selected data (ECG + Lab Results), the <strong>Cardiac Risk Assessment</strong> model would be most suitable. It's designed for beginners and has high accuracy.
                            </p>
                            <Button 
                              size="sm" 
                              className="mt-2"
                              onClick={() => {
                                setSelectedModel('cardiac-risk');
                                setShowModelHelp(false);
                              }}
                            >
                              Use This Model
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Configuration and Run */}
        {selectedModel && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-teal-600" />
                <span>Pipeline Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Data Preprocessing</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Normalize Values</span>
                      <Badge variant="secondary">Auto</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Handle Missing Data</span>
                      <Badge variant="secondary">Auto</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Feature Extraction</span>
                      <Badge variant="secondary">Auto</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Model Parameters</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Training Split</span>
                      <Badge variant="outline">80/20</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Validation Method</span>
                      <Badge variant="outline">Cross-validation</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Performance Metric</span>
                      <Badge variant="outline">Accuracy</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Output Settings</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Confidence Scores</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Visualization</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <span className="text-sm">Export Format</span>
                      <Badge variant="outline">PDF Report</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-6">
                <Button 
                  size="lg" 
                  className="px-8"
                  onClick={handleBuildPipeline}
                  disabled={isBuilding || !selectedModel || selectedData.length === 0}
                >
                  <PlayCircle className="w-5 h-5 mr-2" />
                  {isBuilding ? 'Building Pipeline...' : 'Run ML Pipeline'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}