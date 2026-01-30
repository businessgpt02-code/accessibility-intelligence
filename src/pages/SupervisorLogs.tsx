import { FileText, Clock } from 'lucide-react';

const SupervisorLogs = () => {
    const meetings = [
        {
            id: 1,
            date: '2026-01-20',
            type: 'Kick-off Meeting',
            duration: '45 mins',
            notes: 'Discussed project scope and initial requirements. Approved the choice of React stack.',
            actions: 'Create project roadmap, set up GitHub repo.'
        },
        // Add more meetings
    ];

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-slate-900">Supervisor Meeting Log</h1>
                    <p className="text-slate-500 mt-2">Official record of project supervision and feedback.</p>
                </div>
                <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
                    <FileText size={16} /> Export to PDF
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Meeting Type</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Key Discussions</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Action Items</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {meetings.map((meeting) => (
                                <tr key={meeting.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                        {meeting.date}
                                        <div className="flex items-center gap-1 text-slate-400 font-normal mt-1 text-xs">
                                            <Clock size={12} /> {meeting.duration}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-800">
                                            {meeting.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate" title={meeting.notes}>
                                        {meeting.notes}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate" title={meeting.actions}>
                                        {meeting.actions}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SupervisorLogs;
