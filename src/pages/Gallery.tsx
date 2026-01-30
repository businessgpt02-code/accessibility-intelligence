import { Image } from 'lucide-react';

const Gallery = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">Project Visuals</h1>
                <p className="text-slate-500">Design concepts, architectural diagrams, and implementation previews.</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="break-inside-avoid group cursor-pointer">
                        <div className="relative overflow-hidden rounded-lg bg-slate-100 mb-3 shadow-sm group-hover:shadow-md transition-all">
                            {/* Placeholder Content */}
                            <div className="aspect-[4/3] flex items-center justify-center bg-slate-200 group-hover:scale-105 transition-transform duration-500">
                                <Image className="text-slate-300" size={48} />
                            </div>

                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-medium border border-white/30 px-4 py-2 rounded-full backdrop-blur-sm">View Image</span>
                            </div>
                        </div>

                        <h3 className="text-lg font-serif font-bold text-slate-900 leading-tight group-hover:text-sky-600 transition-colors">
                            figure_{item}: Component Diagram
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                            Visual representation of the system architecture phase {item}.
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
