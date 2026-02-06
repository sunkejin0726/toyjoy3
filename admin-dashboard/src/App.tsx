
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Toys from './pages/Toys';
import Orders from './pages/Orders';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard />;
            case 'toys': return <Toys />;
            case 'orders':
            case 'logistics': return <Orders />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="flex h-screen bg-background-light overflow-hidden">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex-1 flex flex-col min-w-0 overflow-auto">
                <Header />
                <main className="flex-1">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default App;
