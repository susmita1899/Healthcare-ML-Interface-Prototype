import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  BarChart, 
  Download, 
  Share2, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  FileText,
  Eye,
  Brain
} from 'lucide-react';

export function Results() {
  const predictionResults = {
    primaryPrediction: {
      label: 'Low Cardiac Risk',
      confidence: 87,
      recommendation: 'Continue regular monitoring. No immediate intervention required.',
      riskScore: 23
    },
    riskFactors: [
      { factor: 'Age', impact: 'Low', value: '45 years', weight: 15 },
      { factor: 'Blood Pressure', impact: 'Normal', value: '120/80', weight: 10 },
      { factor: 'Cholesterol', impact: 'Elevated', value: 'LDL: 160', weight: 35 },
      { factor: 'ECG Pattern', impact: 'Normal', value: 'Regular rhythm', weight: 20 },
      { factor: 'Family History', impact: 'Moderate', value: 'Paternal CVD', weight: 20 }
    ],
    modelPerformance: {
      accuracy: 92,
      precision: 89,
      recall: 94,
      f1Score: 91
    }
  };

  const visualizationData = [
    { name: 'Very Low Risk', value: 45, color: '#10b981' },
    { name: 'Low Risk', value: 30, color: '#3b82f6' },
    { name: 'Moderate Risk', value: 20, color: '#f59e0b' },
    { name: 'High Risk', value: 5, color: '#ef4444' }
  ];

  return (
    <div className="h-full p-6 overflow-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Results Header */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <BarChart className="w-5 h-5 text-teal-600" />
                <span>ML Pipeline Results</span>
              </CardTitle>
              <p className="text-sm text-slate-600 mt-1">
                Cardiac Risk Assessment • Sarah Johnson (MRN-2024-001) • September 9, 2024
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                View in Imaging Assistant
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share with Team
              </Button>
              <Button size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-12 gap-6">
          {/* Main Prediction */}
          <div className="col-span-4">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-teal-600" />
                  <span>Primary Prediction</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    predictionResults.primaryPrediction.riskScore < 30 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-yellow-100 text-yellow-600'
                  }`}>
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {predictionResults.primaryPrediction.label}
                  </h3>
                  <p className="text-slate-600 mt-2">Risk Score: {predictionResults.primaryPrediction.riskScore}/100</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Confidence Level</span>
                    <span className="text-sm font-medium">{predictionResults.primaryPrediction.confidence}%</span>
                  </div>
                  <Progress value={predictionResults.primaryPrediction.confidence} className="h-2" />
                </div>

                <Card className="bg-slate-50 border-slate-200">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-slate-900 mb-2">Clinical Recommendation</h4>
                    <p className="text-sm text-slate-700">
                      {predictionResults.primaryPrediction.recommendation}
                    </p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>

          {/* Risk Factor Analysis */}
          <div className="col-span-8">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  <span>Risk Factor Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictionResults.riskFactors.map((factor, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h4 className="font-medium text-slate-900">{factor.factor}</h4>
                          <Badge 
                            variant={
                              factor.impact === 'Normal' || factor.impact === 'Low' ? 'secondary' :
                              factor.impact === 'Moderate' ? 'outline' : 'destructive'
                            }
                          >
                            {factor.impact}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 mt-1">{factor.value}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-600">Contribution</p>
                        <p className="font-medium">{factor.weight}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Analysis */}
        <Card>
          <CardContent className="p-0">
            <Tabs defaultValue="visualization" className="w-full">
              <div className="px-6 pt-6">
                <TabsList>
                  <TabsTrigger value="visualization">Data Visualization</TabsTrigger>
                  <TabsTrigger value="performance">Model Performance</TabsTrigger>
                  <TabsTrigger value="workflow">Workflow Templates</TabsTrigger>
                  <TabsTrigger value="interoperability">Department Sharing</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="visualization" className="px-6 pb-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-4">Risk Distribution in Similar Patients</h4>
                    <div className="space-y-3">
                      {visualizationData.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: item.color }}
                          ></div>
                          <span className="text-sm text-slate-600 flex-1">{item.name}</span>
                          <span className="text-sm font-medium">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-4">ECG Analysis Highlights</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Regular sinus rhythm detected</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">No arrhythmias present</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm">Slight T-wave variations noted</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="px-6 pb-6">
                <div className="grid grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-teal-600">{predictionResults.modelPerformance.accuracy}%</p>
                      <p className="text-sm text-slate-600">Accuracy</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-blue-600">{predictionResults.modelPerformance.precision}%</p>
                      <p className="text-sm text-slate-600">Precision</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-green-600">{predictionResults.modelPerformance.recall}%</p>
                      <p className="text-sm text-slate-600">Recall</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-purple-600">{predictionResults.modelPerformance.f1Score}%</p>
                      <p className="text-sm text-slate-600">F1 Score</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="workflow" className="px-6 pb-6">
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Auto-Generated Report Template</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <p><strong>Patient:</strong> Sarah Johnson (MRN-2024-001)</p>
                        <p><strong>Assessment:</strong> Cardiac Risk Evaluation</p>
                        <p><strong>Findings:</strong> Low risk profile with elevated cholesterol</p>
                        <p><strong>Recommendation:</strong> Lifestyle modifications and monitoring</p>
                      </div>
                      <Button size="sm" className="mt-4">
                        <FileText className="w-4 h-4 mr-2" />
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Follow-up Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Schedule lipid panel recheck in 3 months</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Refer to nutritionist for diet counseling</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Patient education on cardiac risk factors</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="interoperability" className="px-6 pb-6">
                <div className="grid grid-cols-3 gap-4">
                  <Card className="border-dashed border-2 border-teal-300">
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 bg-teal-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <Share2 className="w-6 h-6 text-teal-600" />
                      </div>
                      <h4 className="font-medium">Cardiology Department</h4>
                      <p className="text-sm text-slate-600 mt-1">Share full risk assessment</p>
                      <Button size="sm" className="mt-3">Share Results</Button>
                    </CardContent>
                  </Card>

                  <Card className="border-dashed border-2 border-blue-300">
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <h4 className="font-medium">Primary Care</h4>
                      <p className="text-sm text-slate-600 mt-1">Send summary report</p>
                      <Button size="sm" variant="outline" className="mt-3">Send Summary</Button>
                    </CardContent>
                  </Card>

                  <Card className="border-dashed border-2 border-purple-300">
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-purple-600" />
                      </div>
                      <h4 className="font-medium">Patient Portal</h4>
                      <p className="text-sm text-slate-600 mt-1">Patient-friendly summary</p>
                      <Button size="sm" variant="outline" className="mt-3">Prepare Summary</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}