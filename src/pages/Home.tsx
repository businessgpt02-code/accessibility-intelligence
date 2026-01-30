import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="max-w-4xl mx-auto text-center pt-16 pb-12">
            <div className="mb-6 inline-block px-4 py-1.5 bg-sky-50 text-sky-700 text-xs font-bold tracking-wider uppercase rounded-full border border-sky-100">
                Final Year Project 2026
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 mb-8 leading-tight">
                Smart Urban Accessibility  <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-500">
                    Risk Mapping System
                </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Welcome to my academic project blog. Here, I document the research, development, and challenges of building a modern digital solution.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                    to="/weekly"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all font-medium text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                    Read Weekly Logs
                </Link>
                <Link
                    to="/about"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all font-medium text-lg"
                >
                    About Me <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { number: '12', label: 'Weeks of Dev' },
                    { number: '05', label: 'Major Milestones' },
                    { number: '∞', label: 'Lines of Code' }
                ].map((stat, idx) => (
                    <div key={idx} className="p-6 border border-slate-100 bg-white rounded-xl shadow-sm">
                        <div className="text-4xl font-serif font-bold text-sky-600 mb-2">{stat.number}</div>
                        <div className="text-slate-500 text-sm uppercase tracking-wider">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
