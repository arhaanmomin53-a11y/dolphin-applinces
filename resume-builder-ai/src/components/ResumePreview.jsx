import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download, Mail, Phone, MapPin } from 'lucide-react';

const ResumePreview = ({ data }) => {
  const resumeRef = useRef();

  const handleDownload = async () => {
    const element = resumeRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${data.personal.fullName || 'resume'}.pdf`);
  };

  return (
    <div className="sticky top-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">Preview</h3>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition shadow-md"
        >
          <Download size={18} /> Download PDF
        </button>
      </div>

      <div
        ref={resumeRef}
        className="bg-white p-8 shadow-2xl rounded-sm border border-gray-200 min-h-[1100px] w-full text-left"
        style={{ fontFamily: 'var(--sans)' }}
      >
        <header className="border-b-2 border-purple-600 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 uppercase tracking-tight">
            {data.personal.fullName || 'Your Name'}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {data.personal.email && (
              <span className="flex items-center gap-1">
                <Mail size={14} /> {data.personal.email}
              </span>
            )}
            {data.personal.phone && (
              <span className="flex items-center gap-1">
                <Phone size={14} /> {data.personal.phone}
              </span>
            )}
            {data.personal.location && (
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {data.personal.location}
              </span>
            )}
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-lg font-bold text-purple-700 uppercase tracking-wider border-b border-gray-100 mb-4 pb-1">
            Experience
          </h2>
          <div className="space-y-6">
            {data.experience.length > 0 ? (
              data.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-800">{exp.role || 'Role'}</h3>
                    <span className="text-sm text-gray-500 font-medium">{exp.duration}</span>
                  </div>
                  <div className="text-purple-600 text-sm font-semibold mb-2">{exp.company || 'Company'}</div>
                  <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">
                    {exp.description || 'Add your responsibilities...'}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 italic">Add your work experience</p>
            )}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold text-purple-700 uppercase tracking-wider border-b border-gray-100 mb-4 pb-1">
            Education
          </h2>
          <div className="space-y-4">
            {data.education.length > 0 ? (
              data.education.map((edu, index) => (
                <div key={index} className="flex justify-between">
                  <div>
                    <h3 className="font-bold text-gray-800">{edu.school || 'University'}</h3>
                    <p className="text-sm text-gray-600">{edu.degree}</p>
                  </div>
                  <span className="text-sm text-gray-500">{edu.year}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 italic">Add your education</p>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-purple-700 uppercase tracking-wider border-b border-gray-100 mb-4 pb-1">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills ? (
              data.skills.split(',').map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm font-medium"
                >
                  {skill.trim()}
                </span>
              ))
            ) : (
              <p className="text-sm text-gray-400 italic">List your skills</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ResumePreview;
