import { User, Code, GraduationCap } from 'lucide-react';

const About = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
                <h6 className="text-sky-600 font-bold uppercase tracking-widest text-sm mb-4">About Me</h6>
                <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6">Student, Developer, & Researcher</h2>

                <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                    <p>
                        Hello! I am <span className="font-semibold text-slate-900">Rayaan</span>, a final-year Computer Science student passionate about web technologies and user experience design.
                    </p>
                    <p>
                        For my final year project, I am building a Smart Urban Accessibility Risk Mapping System using modern frontend architectures. This blog serves as a living document of my progress, challenges, and breakthroughs throughout the semester.
                    </p>
                </div>

                <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                        <div className="bg-sky-50 p-2 rounded-full">
                            <GraduationCap className="text-sky-600" size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900">Education</h4>
                            <p className="text-sm text-slate-500">B.Sc. Computer Science (Final Year)</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                        <div className="bg-sky-50 p-2 rounded-full">
                            <Code className="text-sky-600" size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900">Skills</h4>
                            <p className="text-sm text-slate-500">React, TypeScript, UI/UX Design</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
                <div className="relative">
                    <div className="absolute inset-0 bg-sky-600 rounded-2xl rotate-6 opacity-10"></div>
                    <div className="relative w-80 h-96 bg-slate-200 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center group">
                        <img
                            /* 
                               TODO: 1. Add your photo to src/assets/ folder
                               2. Rename it to 'profile.jpg' (or update the filename below)
                            */
                            src="/src/assets/profile.jpg"
                            alt="Rayaan"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.parentElement?.classList.add('flex'); // Show placeholder if image missing
                            }}
                        />
                        {/* Fallback Placeholder */}
                        <div className="absolute inset-0 flex-col items-center justify-center bg-slate-100 hidden group-has-[img[style*='display: none']]:flex">
                            <User size={64} className="text-slate-400 mb-2" />
                            <span className="text-slate-500 text-sm font-medium">Add profile.jpg to src/assets</span>
                        </div>
                    </div>
                </div>
            </div>

        </div >
    );
};

export default About;
