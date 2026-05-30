import { useState } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import { Sparkles } from 'lucide-react';

const initialData = {
  personal: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
  },
  experience: [
    { company: '', role: '', duration: '', description: '' }
  ],
  education: [
    { school: '', degree: '', year: '' }
  ],
  skills: '',
  jobDescription: '',
};

function App() {
  const [resumeData, setResumeData] = useState(initialData);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <nav className="bg-white border-b border-gray-200 py-4 px-8 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-purple-600 p-2 rounded-lg">
              <Sparkles className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              ResumeBuilder<span className="text-purple-600">AI</span>
            </span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Elegant. Intelligent. Professional.
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-10 px-6">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Build your dream career with AI
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Create a professional, ATS-friendly resume in minutes. Use our AI tools to optimize your experience for any job.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 xl:col-span-5">
            <ResumeForm data={resumeData} setData={setResumeData} />
          </div>

          <div className="lg:col-span-7 xl:col-span-7">
            <ResumePreview data={resumeData} />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} ResumeBuilder AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
