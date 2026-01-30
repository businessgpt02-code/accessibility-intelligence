import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Layout = ({ children }: { children: ReactNode }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Weekly Logs', path: '/weekly' },
        { name: 'Supervisor', path: '/supervisor' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50">
            {/* Navigation Bar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo / Title */}
                        <NavLink to="/" className="text-2xl font-serif font-bold text-slate-900 tracking-tight">
                            Accessibility<span className="text-sky-600">Intelligence</span>
                        </NavLink>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `text-sm font-medium transition-colors duration-300 ${isActive
                                            ? 'text-sky-600 border-b-2 border-sky-600 pb-1'
                                            : 'text-slate-600 hover:text-slate-900 pb-1 border-b-2 border-transparent hover:border-slate-300'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-slate-600 hover:text-slate-900"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Dropdown */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t border-slate-100 shadow-xl">
                        <div className="flex flex-col px-6 py-4 space-y-4">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `text-lg font-medium ${isActive ? 'text-sky-600' : 'text-slate-600'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content Area */}
            <main className="flex-grow">
                <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-in">
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
                <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Final Year Project. Documenting the journey.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
