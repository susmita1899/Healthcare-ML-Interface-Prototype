import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { PatientData } from './components/PatientData';
import { PipelineBuilder } from './components/PipelineBuilder';
import { Results } from './components/Results';
import { Assistant } from './components/Assistant';
import { Button } from './components/ui/button';
import { MessageSquare, Zap } from 'lucide-react';

export default function App() {
  const [showAssistant, setShowAssistant] = useState(true);
  const [activeTab, setActiveTab] = useState('patient-data');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <h1 className="text-xl text-slate-900">HealthML Assistant</h1>
          </div>
          
          {/* Auto Recommendations Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant={showAssistant ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowAssistant(!showAssistant)}
              className="h-8"
            >
              <MessageSquare className="w-4 h-4 mr-1" />
              Assistant
            </Button>
            <div className="flex items-center space-x-1 px-2 py-1 bg-teal-50 rounded-md border border-teal-200">
              <Zap className="w-3 h-3 text-teal-600" />
              <span className="text-xs text-teal-700">Auto Recommendations</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Content Area */}
        <div className={`flex-1 ${showAssistant ? 'pr-80' : ''}`}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <TabsList className="w-full bg-white border-b border-slate-200 rounded-none h-12">
              <TabsTrigger 
                value="patient-data" 
                className="flex-1 h-10 text-base data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700 data-[state=active]:border-b-2 data-[state=active]:border-teal-600"
              >
                Patient Data
              </TabsTrigger>
              <TabsTrigger 
                value="pipeline-builder" 
                className="flex-1 h-10 text-base data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700 data-[state=active]:border-b-2 data-[state=active]:border-teal-600"
              >
                Pipeline Builder
              </TabsTrigger>
              <TabsTrigger 
                value="results" 
                className="flex-1 h-10 text-base data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700 data-[state=active]:border-b-2 data-[state=active]:border-teal-600"
              >
                Results
              </TabsTrigger>
            </TabsList>

            <TabsContent value="patient-data" className="h-full mt-0">
              <PatientData />
            </TabsContent>
            
            <TabsContent value="pipeline-builder" className="h-full mt-0">
              <PipelineBuilder />
            </TabsContent>
            
            <TabsContent value="results" className="h-full mt-0">
              <Results />
            </TabsContent>
          </Tabs>
        </div>

        {/* Assistant Panel */}
        {showAssistant && (
          <div className="w-80 border-l border-slate-200 bg-white">
            <Assistant activeTab={activeTab} />
          </div>
        )}
      </div>
    </div>
  );
}