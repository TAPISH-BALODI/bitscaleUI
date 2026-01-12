'use client';

import React from 'react';
import DataGrid, { DataRow, GridColumn } from '@/components/DataGrid';
import { AlertCircle, TrendingUp, CheckCircle2, Cloud, ChevronRight, Plus, ChevronLeft, ChevronRight as ChevronRightIcon, X, Play, HelpCircle, Coins, Info, Home, Star, ChevronLeft as ChevronLeftIcon } from 'lucide-react';

const mockData: DataRow[] = [
  {
    id: 1,
    name: 'Mike Braham',
    company: 'Google',
    companyWebsite: 'https://www.example.com',
    linkedinUrl: 'https://www.linkedin.com/in/mike-braham',
    emailStatus: 'Email Found',
    leadSource: 'LinkedIn',
    leadAge: '15 days',
    industry: 'Technology',
    location: 'San Francisco, CA',
    revenue: '$100M+',
    employees: '10,000+',
  },
  {
    id: 2,
    name: 'Alex Johnson',
    company: 'Amazon',
    companyWebsite: 'https://www.sample.com',
    linkedinUrl: 'https://www.linkedin.com/in/alex-johnson',
    emailStatus: 'Email Found',
    leadSource: 'Website',
    leadAge: '8 days',
    industry: 'E-commerce',
    location: 'Seattle, WA',
    revenue: '$500M+',
    employees: '50,000+',
  },
  {
    id: 3,
    name: 'Sarah Thompson',
    company: 'LinkedIn',
    companyWebsite: 'https://www.testsite.com',
    linkedinUrl: 'https://www.linkedin.com/in/sarah-thompson',
    emailStatus: 'Run condition not met',
    leadSource: 'Referral',
    leadAge: '22 days',
    industry: 'Social Media',
    location: 'Sunnyvale, CA',
    revenue: '$50M+',
    employees: '5,000+',
  },
  {
    id: 4,
    name: 'David Lee',
    company: 'Microsoft',
    companyWebsite: 'https://www.demo.com',
    linkedinUrl: 'https://www.linkedin.com/in/david-lee',
    emailStatus: 'Run condition not met',
    leadSource: 'Email Campaign',
    leadAge: '5 days',
    industry: 'Software',
    location: 'Redmond, WA',
    revenue: '$1B+',
    employees: '100,000+',
  },
  {
    id: 5,
    name: 'Emily Carter',
    company: 'TED',
    companyWebsite: 'https://www.siteexample.com',
    linkedinUrl: 'https://www.linkedin.com/in/emily-carter',
    emailStatus: 'Email Found',
    leadSource: 'Conference',
    leadAge: '30 days',
    industry: 'Media',
    location: 'New York, NY',
    revenue: '$10M+',
    employees: '500+',
  },
  {
    id: 6,
    name: 'James Smith',
    company: 'Unilever',
    companyWebsite: 'https://www.webpage.com',
    linkedinUrl: 'https://www.linkedin.com/in/james-smith',
    emailStatus: 'Email Found',
    leadSource: 'Trade Show',
    leadAge: '12 days',
    industry: 'Consumer Goods',
    location: 'London, UK',
    revenue: '$200M+',
    employees: '20,000+',
  },
  {
    id: 7,
    name: 'Laura White',
    company: 'Apple',
    companyWebsite: 'https://www.mywebsite.com',
    linkedinUrl: 'https://www.linkedin.com/in/laura-white',
    emailStatus: 'Run condition not met',
    leadSource: 'Social Media',
    leadAge: '18 days',
    industry: 'Technology',
    location: 'Cupertino, CA',
    revenue: '$500M+',
    employees: '50,000+',
  },
  {
    id: 8,
    name: 'Chris Brown',
    company: 'Google',
    companyWebsite: 'https://www.newsite.com',
    linkedinUrl: 'https://www.linkedin.com/in/chris-brown',
    leadSource: 'Direct',
    leadAge: '3 days',
    industry: 'Technology',
    location: 'Mountain View, CA',
    revenue: '$100M+',
    employees: '10,000+',
    emailStatus: 'Run condition not met',
  },
  {
    id: 9,
    name: 'Jessica Green',
    company: 'Unilever',
    companyWebsite: 'https://www.uniqueurl.com',
    linkedinUrl: 'https://www.linkedin.com/in/jessica-green',
    emailStatus: 'Email Found',
    leadSource: 'Partner',
    leadAge: '25 days',
    industry: 'Consumer Goods',
    location: 'Rotterdam, NL',
    revenue: '$150M+',
    employees: '15,000+',
  },
  {
    id: 10,
    name: 'Daniel Harris',
    company: 'Microsoft',
    companyWebsite: 'https://www.originalsite.com',
    linkedinUrl: 'https://www.linkedin.com/in/daniel-harris',
    emailStatus: 'Email Found',
    leadSource: 'Cold Call',
    leadAge: '7 days',
    industry: 'Software',
    location: 'Seattle, WA',
    revenue: '$800M+',
    employees: '80,000+',
  },
  {
    id: 11,
    name: 'Megan Clark',
    company: 'Apple',
    companyWebsite: 'https://www.freshpage.com',
    linkedinUrl: 'https://www.linkedin.com/in/megan-clark',
    emailStatus: 'Run condition not met',
    leadSource: 'Social Media',
    leadAge: '18 days',
    industry: 'Technology',
    location: 'Cupertino, CA',
    revenue: '$500M+',
    employees: '50,000+',
  },
  {
    id: 12,
    name: 'Brian Lewis',
    company: 'TED',
    companyWebsite: 'https://www.differentdo.com',
    linkedinUrl: 'https://www.linkedin.com/in/brian-lewis',
    emailStatus: 'Email Found',
    leadSource: 'Webinar',
    leadAge: '20 days',
    industry: 'Media',
    location: 'Vancouver, BC',
    revenue: '$15M+',
    employees: '800+',
  },
  {
    id: 13,
    name: 'Samantha Hall',
    company: 'Google',
    companyWebsite: 'https://www.alternativesi.com',
    linkedinUrl: 'https://www.linkedin.com/in/samantha-hall',
    emailStatus: 'Email Found',
    leadSource: 'Paid Ads',
    leadAge: '6 days',
    industry: 'Technology',
    location: 'Los Angeles, CA',
    revenue: '$200M+',
    employees: '25,000+',
  },
];

const columns: GridColumn[] = [
  { id: 'name', label: 'Imported Data', sortable: true, visible: true },
  { id: 'lastUpdated', label: 'Last Updated At', sortable: true, visible: true },
  { id: 'company', label: 'Company Name', sortable: true, visible: true },
  { id: 'companyWebsite', label: 'Company Website', sortable: false, visible: true },
  { id: 'linkedinUrl', label: 'Linkedin Job URL', sortable: false, visible: true },
  { id: 'emailStatus', label: 'Email Waterfall', sortable: true, visible: true },
  { id: 'leadSource', label: 'Lead Source', sortable: true, visible: true },
  { id: 'leadAge', label: 'Lead Age', sortable: true, visible: true },
  { id: 'industry', label: 'Industry', sortable: true, visible: true },
  { id: 'location', label: 'Location', sortable: true, visible: true },
  { id: 'revenue', label: 'Revenue', sortable: true, visible: true },
  { id: 'employees', label: 'Employees', sortable: true, visible: true },
];

interface StatsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  description: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ icon, title, value, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-gray-300 transition-all hover:shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-black group-hover:bg-gray-100 transition-colors">
          <div className="[&>svg]:w-6 [&>svg]:h-6 [&>svg]:stroke-[2.5] [&>svg]:text-black">
            {icon}
          </div>
        </div>
        <TrendingUp className="w-5 h-5 text-black opacity-50" strokeWidth={2} />
      </div>
      <h3 className="text-sm font-medium text-black opacity-70">{title}</h3>
      <p className="text-2xl font-bold text-black mt-2">{value}</p>
      <p className="text-xs text-black mt-1 opacity-60">{description}</p>
    </div>
  );
};

export default function Page() {
  const [selectedRows, setSelectedRows] = React.useState<DataRow[]>([]);
  const [activeGridId, setActiveGridId] = React.useState<string>('bitscale-grid');
  const [grids, setGrids] = React.useState([
    { id: 'bitscale-grid', name: 'Bitscale grid only' },
    { id: 'user-engagement', name: 'User Engagement...' },
    { id: 'customer-insights', name: 'Customer Insights...' },
    { id: 'audience-interact', name: 'Audience Interact...' },
    { id: 'lead-generation', name: 'Lead Generation...' },
  ]);
  const [notifications, setNotifications] = React.useState({
    cloud: true,
    settings: true,
    moreOptions: true,
    helpSupport: true,
    autoRun: true,
  });
  const emailFoundCount = mockData.filter(d => d.emailStatus === 'Email Found').length;
  const completionRate = ((emailFoundCount / mockData.length) * 100).toFixed(1);

  const dismissNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: false }));
  };

  const handleAddGrid = () => {
    const newGridId = `grid-${Date.now()}`;
    const newGrid = { id: newGridId, name: `Grid ${grids.length + 1}` };
    setGrids([...grids, newGrid]);
    setActiveGridId(newGridId);
  };

  const handleRemoveGrid = (gridId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (grids.length > 1) {
      const newGrids = grids.filter(g => g.id !== gridId);
      setGrids(newGrids);
      if (activeGridId === gridId) {
        setActiveGridId(newGrids[0].id);
      }
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-10">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 flex">
        <div className="w-full px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded hover:bg-gray-100 transition-colors">
              <Home className="w-4 h-4 text-gray-600" strokeWidth={2} />
            </button>
            
            <button className="p-1 rounded hover:bg-gray-100 transition-colors">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" strokeWidth={2} />
            </button>
            
            <button className="p-1 rounded hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed" disabled>
              <ChevronLeftIcon className="w-3.5 h-3.5 text-gray-400" strokeWidth={2.5} />
            </button>
            
            <span className="text-sm font-medium text-black">
              Workbook
            </span>
            
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 opacity-50" strokeWidth={2.5} />
            
            <span className="text-sm font-medium text-black">
              Bitscale UX/UI testing flow
            </span>
            
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 opacity-50" strokeWidth={2.5} />
            
            <span className="text-sm font-medium text-black">
              Bitscale grid only
            </span>
            
            <button className="p-1 rounded hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed" disabled>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" strokeWidth={2.5} />
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => dismissNotification('cloud')}
              className="relative p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 group border-2 border-green-500"
            >
              <Cloud className="w-4 h-4 text-green-600 group-hover:text-green-700 transition-colors" strokeWidth={2} />
              <CheckCircle2 className="absolute -bottom-0.5 -right-0.5 w-3 h-3 text-green-600 bg-white rounded-full" strokeWidth={2.5} />
              {notifications.cloud && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full border-2 border-white shadow-sm animate-pulse"></span>
              )}
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg">
              <Coins className="w-4 h-4 text-green-600" strokeWidth={2} />
              <span className="text-sm text-green-700 font-medium">
                500/500
              </span>
              <button className="px-2.5 py-0.5 bg-green-600 text-white rounded-full text-xs font-medium hover:bg-green-700 transition-colors">
                Free
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="fixed top-[49px] left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="w-full pt-5 px-6 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-black whitespace-nowrap">
              Grid running
            </span>
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden min-w-0">
              <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: '10%' }}></div>
            </div>
            <span className="text-xs font-medium text-blue-600 whitespace-nowrap">
              10%
            </span>
          </div>
       
        </div>
      </div>

      <div className="fixed top-[110px] left-0 right-0 z-30 bg-red-600 px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <p className="text-white font-medium text-sm">
            Payment failed. 450,000 credits will permanently expire in 30 days
          </p>
          <Info className="w-5 h-5 text-white flex-shrink-0" strokeWidth={2} />
        </div>
        <button className="px-4 py-2 bg-white text-gray-800 rounded-lg hover:bg-gray-100 transition-colors font-medium text-sm whitespace-nowrap">
          Pay Now
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-[150px]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-black mb-2">Data Management Dashboard</h2>
          <p className="text-black text-lg opacity-70">
            Advanced grid with sorting, filtering, and real-time data visualization
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            icon={<CheckCircle2 strokeWidth={2.5} />}
            title="Total Records"
            value={mockData.length}
            description="Loaded from database"
          />
          <StatsCard
            icon={<CheckCircle2 strokeWidth={2.5} />}
            title="Emails Found"
            value={emailFoundCount}
            description={`${completionRate}% completion rate`}
          />
          <StatsCard
            icon={<AlertCircle strokeWidth={2.5} />}
            title="Conditions Not Met"
            value={mockData.length - emailFoundCount}
            description="Requires action"
          />
          <StatsCard
            icon={<TrendingUp strokeWidth={2.5} />}
            title="Success Rate"
            value={`${completionRate}%`}
            description="Email discovery rate"
          />
        </div>
      </div>

      <div className="w-full">
        <DataGrid
          columns={columns}
          data={mockData}
          rowsPerPage={10}
          onRowClick={(row) => {
            console.log('Row clicked:', row);
            setSelectedRows([...selectedRows, row]);
          }}
        />
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-gray-100 border-t-2 border-gray-300 z-30 shadow-lg">
        <div className="flex items-stretch h-9">
          <div className="flex items-center h-full overflow-x-auto flex-1 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <button
              onClick={handleAddGrid}
              className="px-3 h-full flex items-center gap-1.5 border-r border-gray-300 bg-gray-100 hover:bg-gray-200 transition-colors text-xs font-medium text-black whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
              Grid
            </button>
            
            <div className="flex items-center h-full">
              {grids.map((grid) => (
                <div
                  key={grid.id}
                  onClick={() => setActiveGridId(grid.id)}
                  className={`
                    relative px-3 h-full flex items-center gap-1.5 border-r border-gray-300 cursor-pointer transition-all
                    ${activeGridId === grid.id 
                      ? 'bg-white text-black border-t-2 border-t-black shadow-sm -mt-0.5' 
                      : 'bg-gray-100 hover:bg-gray-200 text-black'
                    }
                  `}
                >
                  <span className="truncate max-w-[140px]">{grid.name}</span>
                  {grids.length > 1 && (
                    <button
                      onClick={(e) => handleRemoveGrid(grid.id, e)}
                      className="p-0.5 hover:bg-gray-300 rounded transition-colors opacity-70 hover:opacity-100"
                    >
                      <X className="w-3 h-3" strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-0.5 border-l border-gray-300 bg-gray-50 px-1.5">
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors group" title="Previous">
              <ChevronLeft className="w-3.5 h-3.5 text-black group-hover:text-black transition-colors" strokeWidth={2.5} />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors group" title="Next">
              <ChevronRightIcon className="w-3.5 h-3.5 text-black group-hover:text-black transition-colors" strokeWidth={2.5} />
            </button>
            <div className="w-px h-5 bg-gray-300 mx-1"></div>
            <button className="px-2 py-1 text-xs font-medium text-black hover:bg-gray-200 rounded transition-colors">
              Kill Run
            </button>
            <button 
              onClick={() => dismissNotification('autoRun')}
              className="relative px-2 py-1 text-xs font-medium text-black hover:bg-gray-200 rounded transition-colors flex items-center gap-1 group"
            >
              <Play className="w-3 h-3 text-black group-hover:text-black transition-colors" strokeWidth={2.5} />
              Auto Run
              {notifications.autoRun && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full border border-white shadow-sm animate-pulse"></span>
              )}
            </button>
            <button className="px-2 py-1 text-xs font-medium text-black hover:bg-gray-200 rounded transition-colors">
              Auto Dedupe
            </button>
            <button 
              onClick={() => dismissNotification('helpSupport')}
              className="relative px-2 py-1 text-xs font-medium text-black hover:bg-gray-200 rounded transition-colors flex items-center gap-1 group"
            >
              <HelpCircle className="w-3 h-3 text-black group-hover:text-black transition-colors" strokeWidth={2.5} />
              B Support
              {notifications.helpSupport && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full border border-white shadow-sm animate-pulse"></span>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
