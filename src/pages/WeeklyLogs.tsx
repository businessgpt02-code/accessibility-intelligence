import { Calendar, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react';

const WeeklyLogs = () => {
    const weeks = [
        {
            id: 1,
            dates: 'Jan 20 - Jan 26',
            title: 'Project Inception & Requirements Analysis',
            objectives: ['Define project scope', 'Set up initial repository', 'Draft requirements document'],
            challenges: 'Deciding on the optimal tech stack for performance vs. dev speed.',
            outcomes: 'Selected React + Vite + Tailwind. Initial project structure created.'
        },
        // Add more weeks here
    ];

    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">Weekly Progress Logs</h1>
                <p className="text-slate-500">A detailed record of development milestones and reflections.</p>
            </div>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                {weeks.map((week) => (
                    <div key={week.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                        {/* Timeline Dot */}
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                            <span className="text-xs font-bold">{week.id}</span>
                        </div>

                        {/* Content Card */}
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-2 text-sky-600 text-sm font-bold mb-2">
                                <Calendar size={14} /> {week.dates}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">{week.title}</h3>

                            <div className="space-y-4 text-sm">
                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-slate-700 mb-2">
                                        <CheckCircle size={16} className="text-emerald-500" /> Objectives
                                    </h4>
                                    <ul className="list-disc list-inside text-slate-600 space-y-1 ml-6">
                                        {week.objectives.map((obj, i) => (
                                            <li key={i}>{obj}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                                    <h4 className="flex items-center gap-2 font-semibold text-amber-800 mb-1">
                                        <AlertCircle size={16} /> Challenges
                                    </h4>
                                    <p className="text-amber-900/80">{week.challenges}</p>
                                </div>

                                <div className="p-3 bg-sky-50 rounded-lg border border-sky-100">
                                    <h4 className="flex items-center gap-2 font-semibold text-sky-800 mb-1">
                                        <Lightbulb size={16} /> Key Outcomes
                                    </h4>
                                    <p className="text-sky-900/80">{week.outcomes}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeeklyLogs;
