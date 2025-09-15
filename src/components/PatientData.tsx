import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';

import { Upload, Search, Share2, FileText, Camera, Activity, Users } from 'lucide-react';

export function PatientData() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string | null>('patient-001');
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);

  const mockPatients = [
    { id: 'patient-001', name: 'Sarah Johnson', age: 45, mrn: 'MRN-2024-001', department: 'Cardiology' },
    { id: 'patient-002', name: 'Michael Chen', age: 62, mrn: 'MRN-2024-002', department: 'Radiology' },
    { id: 'patient-003', name: 'Emma Davis', age: 34, mrn: 'MRN-2024-003', department: 'Neurology' },
  ];

  const mockPatientData = {
    demographics: {
      name: 'Sarah Johnson',
      age: 45,
      gender: 'Female',
      mrn: 'MRN-2024-001',
      dob: '1979-03-15',
      phone: '(555) 123-4567',
      address: '123 Main St, City, State 12345'
    },
    vitals: {
      temperature: '98.6°F',
      bloodPressure: '120/80',
      heartRate: '72 bpm',
      respiratoryRate: '16/min',
      oxygenSat: '98%'
    },
    labResults: [
      { test: 'Complete Blood Count', date: '2024-09-08', status: 'Normal', value: 'WBC: 7.2K/μL' },
      { test: 'Lipid Panel', date: '2024-09-07', status: 'Elevated', value: 'LDL: 160 mg/dL' },
      { test: 'HbA1c', date: '2024-09-06', status: 'Normal', value: '5.4%' },
    ],
    imaging: [
      { type: 'Chest X-Ray', date: '2024-09-08', status: 'Pending Review' },
      { type: 'ECG', date: '2024-09-08', status: 'Normal' },
      { type: 'Echo', date: '2024-09-07', status: 'Mild Regurgitation' },
    ]
  };

  const handleFileUpload = (category: string) => {
    setUploadProgress(category);
    setTimeout(() => {
      setUploadProgress(null);
    }, 2000);
  };



  return (
    <div className="h-full p-6 overflow-auto">
      <div className="grid grid-cols-12 gap-6 h-full">
        {/* Patient Search/List */}
        <div className="col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-teal-600" />
                <span>Patient Search</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="space-y-2">
                  {mockPatients.map((patient) => (
                    <div
                      key={patient.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedPatient === patient.id 
                          ? 'bg-teal-50 border-teal-200' 
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                      onClick={() => setSelectedPatient(patient.id)}
                    >
                      <div className="font-medium">{patient.name}</div>
                      <div className="text-sm text-slate-600">{patient.mrn}</div>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {patient.department}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Dashboard */}
        <div className="col-span-9">
          <div className="space-y-6 h-full">
            {/* Demographics Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <span>Patient Information - {mockPatientData.demographics.name}</span>
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Across Departments
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-slate-600">Age</Label>
                    <p>{mockPatientData.demographics.age} years</p>
                  </div>
                  <div>
                    <Label className="text-slate-600">Gender</Label>
                    <p>{mockPatientData.demographics.gender}</p>
                  </div>
                  <div>
                    <Label className="text-slate-600">MRN</Label>
                    <p>{mockPatientData.demographics.mrn}</p>
                  </div>
                  <div>
                    <Label className="text-slate-600">DOB</Label>
                    <p>{mockPatientData.demographics.dob}</p>
                  </div>
                  <div>
                    <Label className="text-slate-600">Phone</Label>
                    <p>{mockPatientData.demographics.phone}</p>
                  </div>
                  <div>
                    <Label className="text-slate-600">Current Vitals</Label>
                    <p className="text-sm">BP: {mockPatientData.vitals.bloodPressure}, HR: {mockPatientData.vitals.heartRate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Upload and Categories */}
            <Card className="flex-1">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-teal-600" />
                  <span>Structured Data Capture</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="upload" className="h-full">
                  <TabsList>
                    <TabsTrigger value="upload">Upload Data</TabsTrigger>
                    <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
                    <TabsTrigger value="imaging">Imaging</TabsTrigger>
                    <TabsTrigger value="reports">Reports</TabsTrigger>
                  </TabsList>

                  <TabsContent value="upload" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Card className="p-4 border-dashed border-2 border-slate-300 hover:border-teal-400 cursor-pointer transition-colors">
                        <div className="text-center" onClick={() => handleFileUpload('imaging')}>
                          <Camera className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                          <p className="font-medium">Upload Imaging</p>
                          <p className="text-sm text-slate-600">MRI, CT, X-Ray, Echo</p>
                          {uploadProgress === 'imaging' && (
                            <div className="mt-2">
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div className="bg-teal-600 h-2 rounded-full w-3/4 transition-all duration-300"></div>
                              </div>
                              <p className="text-xs text-teal-600 mt-1">Auto-categorizing...</p>
                            </div>
                          )}
                        </div>
                      </Card>

                      <Card className="p-4 border-dashed border-2 border-slate-300 hover:border-teal-400 cursor-pointer transition-colors">
                        <div className="text-center" onClick={() => handleFileUpload('biosignals')}>
                          <Activity className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                          <p className="font-medium">Upload Biosignals</p>
                          <p className="text-sm text-slate-600">ECG, EEG, EMG</p>
                          {uploadProgress === 'biosignals' && (
                            <div className="mt-2">
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div className="bg-teal-600 h-2 rounded-full w-3/4 transition-all duration-300"></div>
                              </div>
                              <p className="text-xs text-teal-600 mt-1">Auto-categorizing...</p>
                            </div>
                          )}
                        </div>
                      </Card>

                      <Card className="p-4 border-dashed border-2 border-slate-300 hover:border-teal-400 cursor-pointer transition-colors">
                        <div className="text-center" onClick={() => handleFileUpload('pathology')}>
                          <FileText className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                          <p className="font-medium">Upload Pathology</p>
                          <p className="text-sm text-slate-600">Biopsy, Histology</p>
                          {uploadProgress === 'pathology' && (
                            <div className="mt-2">
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div className="bg-teal-600 h-2 rounded-full w-3/4 transition-all duration-300"></div>
                              </div>
                              <p className="text-xs text-teal-600 mt-1">Auto-categorizing...</p>
                            </div>
                          )}
                        </div>
                      </Card>

                      <Card className="p-4 border-dashed border-2 border-slate-300 hover:border-teal-400 cursor-pointer transition-colors">
                        <div className="text-center" onClick={() => handleFileUpload('patient-input')}>
                          <Users className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                          <p className="font-medium">Patient Input</p>
                          <p className="text-sm text-slate-600">Symptoms, History</p>
                          {uploadProgress === 'patient-input' && (
                            <div className="mt-2">
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div className="bg-teal-600 h-2 rounded-full w-3/4 transition-all duration-300"></div>
                              </div>
                              <p className="text-xs text-teal-600 mt-1">Processing...</p>
                            </div>
                          )}
                        </div>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="lab-results">
                    <div className="space-y-3">
                      {mockPatientData.labResults.map((lab, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div>
                            <p className="font-medium">{lab.test}</p>
                            <p className="text-sm text-slate-600">{lab.date} • {lab.value}</p>
                          </div>
                          <Badge variant={lab.status === 'Normal' ? 'secondary' : 'destructive'}>
                            {lab.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="imaging">
                    <div className="space-y-3">
                      {mockPatientData.imaging.map((img, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div>
                            <p className="font-medium">{img.type}</p>
                            <p className="text-sm text-slate-600">{img.date}</p>
                          </div>
                          <Badge variant={img.status === 'Normal' ? 'secondary' : 'outline'}>
                            {img.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="reports">
                    <div className="text-center py-8 text-slate-600">
                      <FileText className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                      <p>No reports uploaded yet</p>
                      <Button className="mt-4" onClick={() => handleFileUpload('reports')}>
                        Upload Report
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}