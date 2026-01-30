import { Mail, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    return (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
                <h1 className="text-4xl font-serif font-bold text-slate-900 mb-6">Get in Touch</h1>
                <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                    Have feedback on the project or want to discuss technical details? Feel free to reach out using the form or contact details below.
                </p>

                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-sky-600 mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-slate-900">University</h4>
                            <p className="text-slate-500">Dept. of Computer Science<br />City University of Technology</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Mail className="text-sky-600 mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-slate-900">Email</h4>
                            <p className="text-slate-500">student.id@uni.edu</p>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex gap-4">
                        <a href="#" className="p-2 bg-slate-50 text-slate-600 rounded-full hover:bg-sky-50 hover:text-sky-600 transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href="#" className="p-2 bg-slate-50 text-slate-600 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors">
                            <Github size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-slate-50 border-b-2 border-slate-200 focus:border-sky-600 outline-none transition-colors"
                            placeholder="Jane Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-slate-50 border-b-2 border-slate-200 focus:border-sky-600 outline-none transition-colors"
                            placeholder="jane@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Message</label>
                        <textarea
                            rows={4}
                            className="w-full px-4 py-3 bg-slate-50 border-b-2 border-slate-200 focus:border-sky-600 outline-none transition-colors resize-none"
                            placeholder="Enter your message here..."
                        />
                    </div>

                    <button className="w-full py-4 bg-sky-600 text-white font-bold tracking-wide hover:bg-sky-700 transition-colors rounded-lg shadow-lg shadow-sky-200">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
