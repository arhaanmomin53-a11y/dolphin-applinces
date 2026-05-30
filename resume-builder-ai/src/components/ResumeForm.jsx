import { Plus, Trash2, Sparkles } from 'lucide-react';
import AIAction from './AIAction';

const ResumeForm = ({ data, setData }) => {
  const handleChange = (section, index, field, value) => {
    if (index === null) {
      setData({ ...data, [section]: { ...data[section], [field]: value } });
    } else {
      const newSection = [...data[section]];
      newSection[index] = { ...newSection[index], [field]: value };
      setData({ ...data, [section]: newSection });
    }
  };

  const addItem = (section, template) => {
    setData({ ...data, [section]: [...data[section], template] });
  };

  const removeItem = (section, index) => {
    const newSection = data[section].filter((_, i) => i !== index);
    setData({ ...data, [section]: newSection });
  };

  return (
    <div className="space-y-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            value={data.personal.fullName}
            onChange={(e) => handleChange('personal', null, 'fullName', e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            value={data.personal.email}
            onChange={(e) => handleChange('personal', null, 'email', e.target.value)}
          />
          <input
            type="text"
            placeholder="Phone"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            value={data.personal.phone}
            onChange={(e) => handleChange('personal', null, 'phone', e.target.value)}
          />
          <input
            type="text"
            placeholder="Location"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            value={data.personal.location}
            onChange={(e) => handleChange('personal', null, 'location', e.target.value)}
          />
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Experience</h3>
          <button
            onClick={() => addItem('experience', { company: '', role: '', duration: '', description: '' })}
            className="flex items-center gap-1 text-sm bg-purple-50 text-purple-600 px-3 py-1 rounded-full hover:bg-purple-100 transition"
          >
            <Plus size={16} /> Add
          </button>
        </div>
        {data.experience.map((exp, index) => (
          <div key={index} className="p-4 border rounded-lg mb-4 space-y-3 relative group">
            <button
              onClick={() => removeItem('experience', index)}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Company"
                className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                value={exp.company}
                onChange={(e) => handleChange('experience', index, 'company', e.target.value)}
              />
              <input
                type="text"
                placeholder="Role"
                className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                value={exp.role}
                onChange={(e) => handleChange('experience', index, 'role', e.target.value)}
              />
            </div>
            <input
              type="text"
              placeholder="Duration (e.g., 2020 - Present)"
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              value={exp.duration}
              onChange={(e) => handleChange('experience', index, 'duration', e.target.value)}
            />
            <textarea
              placeholder="Description"
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none h-24"
              value={exp.description}
              onChange={(e) => handleChange('experience', index, 'description', e.target.value)}
            />
            <AIAction
              text={exp.description}
              type="experience"
              jobDescription={data.jobDescription}
              onApply={(suggested) => handleChange('experience', index, 'description', suggested)}
            />
          </div>
        ))}
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Education</h3>
          <button
            onClick={() => addItem('education', { school: '', degree: '', year: '' })}
            className="flex items-center gap-1 text-sm bg-purple-50 text-purple-600 px-3 py-1 rounded-full hover:bg-purple-100 transition"
          >
            <Plus size={16} /> Add
          </button>
        </div>
        {data.education.map((edu, index) => (
          <div key={index} className="p-4 border rounded-lg mb-4 space-y-3 relative group">
            <button
              onClick={() => removeItem('education', index)}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
            >
              <Trash2 size={18} />
            </button>
            <input
              type="text"
              placeholder="School/University"
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              value={edu.school}
              onChange={(e) => handleChange('education', index, 'school', e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Degree"
                className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                value={edu.degree}
                onChange={(e) => handleChange('education', index, 'degree', e.target.value)}
              />
              <input
                type="text"
                placeholder="Year"
                className="p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                value={edu.year}
                onChange={(e) => handleChange('education', index, 'year', e.target.value)}
              />
            </div>
          </div>
        ))}
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Skills (Comma separated)</h3>
        <textarea
          placeholder="React, Node.js, Design Systems, AI..."
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none h-20"
          value={data.skills}
          onChange={(e) => setData({ ...data, skills: e.target.value })}
        />
      </section>

      <section className="bg-purple-50 p-4 rounded-xl border border-purple-100">
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2 text-purple-800">
          <Sparkles size={18} /> AI Resume Optimization
        </h3>
        <p className="text-sm text-purple-600 mb-3">Paste the job description here to optimize your resume bullets.</p>
        <textarea
          placeholder="Job description..."
          className="w-full p-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none h-32 bg-white"
          value={data.jobDescription}
          onChange={(e) => setData({ ...data, jobDescription: e.target.value })}
        />
      </section>
    </div>
  );
};

export default ResumeForm;
