
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../App';

const MailIcon = () => <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>;
const LockIcon = () => <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>;

export default function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const auth = useAuth();

    const from = location.state?.from?.pathname || "/admin/upload";

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');

        // Mock authentication
        if (email === 'admin@email.com' && password === 'password123') {
            auth.login(() => {
                navigate(from, { replace: true });
            });
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <div className="w-full max-w-md p-8 space-y-8 bg-secondary-dark rounded-2xl shadow-2xl shadow-primary-accent/10 relative overflow-hidden">
                <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary-accent/10 rounded-full filter blur-3xl animate-pulse"></div>

                <div className="relative z-10">
                    <h2 className="text-3xl font-bold text-center text-white">Admin Portal</h2>
                    <p className="text-center text-gray-400 mt-2">Login to manage the platform.</p>
                </div>

                <form className="mt-8 space-y-6 relative z-10" onSubmit={handleSubmit}>
                     {error && <p className="text-red-500 text-center text-sm">{error}</p>}
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div className="relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                               <MailIcon/>
                           </div>
                           <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-gray-600 bg-primary-dark placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-primary-accent focus:border-primary-accent focus:z-10 sm:text-sm transition-all"
                                placeholder="Email address (admin@email.com)"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="relative pt-4">
                             <div className="absolute inset-y-0 left-0 pl-3 pt-4 flex items-center pointer-events-none">
                               <LockIcon/>
                           </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-gray-600 bg-primary-dark placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-primary-accent focus:border-primary-accent focus:z-10 sm:text-sm transition-all"
                                placeholder="Password (password123)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-accent hover:bg-primary-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-accent-hover transition-all duration-300 shadow-lg shadow-primary-accent/30 hover:shadow-glow-purple"
                        >
                            Log In
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
