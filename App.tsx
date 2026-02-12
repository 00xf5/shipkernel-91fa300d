import React, { useState } from 'react';
import * as framerMotion from 'framer-motion';
// Assuming Icon component is globally available

// Placeholder for global Icon component for the demo
const Icon = ({ name, className }: { name: string; className?: string }) => {
  // In a real app, this would dynamically load SVG icons based on 'name'
  // For this demo, we'll just return a simple placeholder div
  return <div className={`inline-block ${className}`}>{name}</div>;
};

const GlassCard = ({ children, className, ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) => (
  <framerMotion.motion.div
    className={`bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] p-6 rounded-3xl ${className}`}
    whileHover={{ scale: 1.02, borderColor: 'rgba(255, 255, 255, 0.2)' }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    {...props}
  >
    {children}
  </framerMotion.motion.div>
);

const NavItem = ({ children, page, currentPage, setCurrentPage }: { children: React.ReactNode; page: string; currentPage: string; setCurrentPage: (page: string) => void }) => (
  <framerMotion.motion.button
    onClick={() => setCurrentPage(page)}
    className={`px-4 py-2 rounded-lg font-medium tracking-tight transition-colors duration-300 ${currentPage === page ? 'text-white bg-white/[0.1] border border-white/[0.1]' : 'text-white/70 hover:text-white'}`}
    whileHover={{ y: -3, scale: 1.05 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
  >
    {children}
  </framerMotion.motion.button>
);

const DashboardPage = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Left Column - Main Insights */}
      <div className="col-span-8 grid grid-cols-2 gap-8">
        {/* Property Overview Card */}
        <GlassCard
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.4 }}
          className="col-span-2"
        >
          <h2 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2">
            <Icon name="Home" className="w-6 h-6 text-purple-400" /> Property Overview
          </h2>
          <div className="grid grid-cols-3 gap-4 text-white/80">
            <div>
              <p className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">124</p>
              <p className="text-sm text-white/60">Total Units</p>
            </div>
            <div>
              <p className="text-4xl font-bold tracking-tight text-green-400">98</p>
              <p className="text-sm text-white/60">Occupied</p>
            </div>
            <div>
              <p className="text-4xl font-bold tracking-tight text-red-400">16</p>
              <p className="text-sm text-white/60">Vacant</p>
            </div>
          </div>
          <framerMotion.motion.button
            className="mt-6 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View All Properties
          </framerMotion.motion.button>
        </GlassCard>

        {/* Rent Status Card */}
        <GlassCard
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.6 }}
        >
          <h2 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2">
            <Icon name="DollarSign" className="w-6 h-6 text-green-400" /> Rent Status
          </h2>
          <ul className="space-y-3">
            <li className="flex justify-between items-center">
              <span className="text-white/70">Overdue</span>
              <span className="text-lg font-medium text-red-400">$12,500 <span className="text-sm text-white/50">(7 units)</span></span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-white/70">Pending</span>
              <span className="text-lg font-medium text-yellow-400">$8,200 <span className="text-sm text-white/50">(4 units)</span></span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-white/70">Paid (This Month)</span>
              <span className="text-lg font-medium text-green-400">$55,000 <span className="text-sm text-white/50">(87 units)</span></span>
            </li>
          </ul>
        </GlassCard>

        {/* Maintenance Requests Card */}
        <GlassCard
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.7 }}
        >
          <h2 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2">
            <Icon name="Tool" className="w-6 h-6 text-cyan-400" /> Maintenance Requests
          </h2>
          <ul className="space-y-3">
            <li className="flex justify-between items-center">
              <span className="text-white/70">New</span>
              <span className="text-lg font-medium text-cyan-400">3</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-white/70">In Progress</span>
              <span className="text-lg font-medium text-yellow-400">5</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-white/70">Completed Today</span>
              <span className="text-lg font-medium text-green-400">2</span>
            </li>
          </ul>
        </GlassCard>
      </div>

      {/* Right Column - Quick Actions & Tenant Summary */}
      <div className="col-span-4 grid grid-cols-1 gap-8">
        {/* Tenant Summary Card */}
        <GlassCard
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.5 }}
        >
          <h2 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2">
            <Icon name="Users" className="w-6 h-6 text-pink-400" /> Tenant Summary
          </h2>
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-red-400">186</p>
              <p className="text-sm text-white/60">Total Tenants</p>
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight text-green-400">+5</p>
              <p className="text-sm text-white/60">New This Month</p>
            </div>
          </div>
          <framerMotion.motion.button
            className="w-full px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View All Tenants
          </framerMotion.motion.button>
        </GlassCard>

        {/* Quick Actions Card */}
        <GlassCard
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.8 }}
        >
          <h2 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2">
            <Icon name="Zap" className="w-6 h-6 text-indigo-400" /> Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <framerMotion.motion.button
              className="flex flex-col items-center p-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-white/80 transition-colors duration-200"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon name="Building" className="w-6 h-6 mb-2 text-indigo-400" />
              <span className="text-sm font-medium tracking-tight">Add Property</span>
            </framerMotion.motion.button>
            <framerMotion.motion.button
              className="flex flex-col items-center p-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-white/80 transition-colors duration-200"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon name="UserPlus" className="w-6 h-6 mb-2 text-pink-400" />
              <span className="text-sm font-medium tracking-tight">Add Tenant</span>
            </framerMotion.motion.button>
            <framerMotion.motion.button
              className="flex flex-col items-center p-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-white/80 transition-colors duration-200"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon name="CreditCard" className="w-6 h-6 mb-2 text-green-400" />
              <span className="text-sm font-medium tracking-tight">Record Payment</span>
            </framerMotion.motion.button>
            <framerMotion.motion.button
              className="flex flex-col items-center p-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-white/80 transition-colors duration-200"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon name="FileText" className="w-6 h-6 mb-2 text-cyan-400" />
              <span className="text-sm font-medium tracking-tight">New Bill</span>
            </framerMotion.motion.button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

// --- New Page Components Below ---

const PropertiesPage = () => (
  <framerMotion.motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="min-h-[60vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black rounded-3xl p-8 border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
  >
    <h2 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 mb-8">Our Portfolio of Estates</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <GlassCard
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
        className="flex flex-col items-start gap-4"
      >
        <Icon name="Building" className="w-8 h-8 text-indigo-400" />
        <h3 className="text-xl font-medium tracking-tight text-white/90">Luxury Apartments</h3>
        <p className="text-white/70 text-sm">Manage high-end residential units with bespoke services.</p>
        <framerMotion.motion.button
          className="mt-4 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Explore Units
        </framerMotion.motion.button>
      </GlassCard>
      <GlassCard
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
        className="flex flex-col items-start gap-4"
      >
        <Icon name="Home" className="w-8 h-8 text-green-400" />
        <h3 className="text-xl font-medium tracking-tight text-white/90">Suburban Homes</h3>
        <p className="text-white/70 text-sm">Oversee a collection of family-friendly properties.</p>
        <framerMotion.motion.button
          className="mt-4 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          View Houses
        </framerMotion.motion.button>
      </GlassCard>
      <GlassCard
        initial={{ x: 30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.3 }}
        className="flex flex-col items-start gap-4"
      >
        <Icon name="Warehouse" className="w-8 h-8 text-cyan-400" />
        <h3 className="text-xl font-medium tracking-tight text-white/90">Commercial Spaces</h3>
        <p className="text-white/70 text-sm">Handle a diverse portfolio of business properties.</p>
        <framerMotion.motion.button
          className="mt-4 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Office & Retail
        </framerMotion.motion.button>
      </GlassCard>
    </div>
  </framerMotion.motion.div>
);

const TenantsPage = () => (
  <framerMotion.motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="min-h-[60vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black rounded-3xl p-8 border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
  >
    <h2 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 mb-8">Valued Occupants</h2>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <GlassCard
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
        className="lg:col-span-2"
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="Users" className="w-6 h-6 text-pink-400" /> Active Tenants</h3>
        <ul className="space-y-4">
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <Icon name="User" className="w-5 h-5 text-white/60" />
            <span className="text-white/80 font-medium">Jane Doe</span>
            <span className="ml-auto text-white/50 text-sm">Apt 101, Elm St.</span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <Icon name="User" className="w-5 h-5 text-white/60" />
            <span className="text-white/80 font-medium">John Smith</span>
            <span className="ml-auto text-white/50 text-sm">Unit B, Oak Ave.</span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <Icon name="User" className="w-5 h-5 text-white/60" />
            <span className="text-white/80 font-medium">Emily White</span>
            <span className="ml-auto text-white/50 text-sm">Suite 3, Pine Rd.</span>
          </framerMotion.motion.li>
        </ul>
        <framerMotion.motion.button
          className="mt-6 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Manage All Tenants
        </framerMotion.motion.button>
      </GlassCard>
      <GlassCard
        initial={{ x: 30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
        className="flex flex-col justify-between"
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="UserPlus" className="w-6 h-6 text-indigo-400" /> Tenant Onboarding</h3>
        <p className="text-white/70 text-sm mb-4">Streamline the process for new tenant applications and move-ins.</p>
        <framerMotion.motion.button
          className="w-full px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(124,58,237,0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          Add New Tenant
        </framerMotion.motion.button>
      </GlassCard>
    </div>
  </framerMotion.motion.div>
);

const RentPage = () => (
  <framerMotion.motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="min-h-[60vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black rounded-3xl p-8 border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
  >
    <h2 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-teal-400 to-cyan-400 mb-8">Rent Cycle Management</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <GlassCard
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="DollarSign" className="w-6 h-6 text-green-400" /> Monthly Summary</h3>
        <ul className="space-y-3">
          <li className="flex justify-between items-center">
            <span className="text-white/70">Total Due</span>
            <span className="text-lg font-medium text-white">$75,000</span>
          </li>
          <li className="flex justify-between items-center">
            <span className="text-white/70">Collected</span>
            <span className="text-lg font-medium text-green-400">$62,500</span>
          </li>
          <li className="flex justify-between items-center">
            <span className="text-white/70">Outstanding</span>
            <span className="text-lg font-medium text-red-400">$12,500</span>
          </li>
        </ul>
        <framerMotion.motion.button
          className="mt-6 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          View Detailed Report
        </framerMotion.motion.button>
      </GlassCard>
      <GlassCard
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="Clock" className="w-6 h-6 text-yellow-400" /> Upcoming Payments</h3>
        <ul className="space-y-3">
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Apt 203 (Smith)</span>
            <span className="text-lg font-medium text-white/80">$1,500 <span className="text-sm text-white/50">(Due 25th)</span></span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Unit C (Johnson)</span>
            <span className="text-lg font-medium text-white/80">$1,200 <span className="text-sm text-white/50">(Due 28th)</span></span>
          </framerMotion.motion.li>
        </ul>
        <framerMotion.motion.button
          className="mt-6 w-full px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,255,255,0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          Record New Payment
        </framerMotion.motion.button>
      </GlassCard>
    </div>
  </framerMotion.motion.div>
);

const BillsPage = () => (
  <framerMotion.motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="min-h-[60vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black rounded-3xl p-8 border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
  >
    <h2 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mb-8">Utility & Expense Ledger</h2>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <GlassCard
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
        className="lg:col-span-2"
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="FileText" className="w-6 h-6 text-blue-400" /> Recent Bills</h3>
        <ul className="space-y-4">
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Electricity - Main Office</span>
            <span className="text-lg font-medium text-red-400">$450.00 <span className="text-sm text-white/50">(Due 15th)</span></span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Water - Building A</span>
            <span className="text-lg font-medium text-yellow-400">$120.50 <span className="text-sm text-white/50">(Due 20th)</span></span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Internet - Apt 301</span>
            <span className="text-lg font-medium text-green-400">$75.00 <span className="text-sm text-white/50">(Paid)</span></span>
          </framerMotion.motion.li>
        </ul>
        <framerMotion.motion.button
          className="mt-6 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          View All Expenses
        </framerMotion.motion.button>
      </GlassCard>
      <GlassCard
        initial={{ x: 30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
        className="flex flex-col justify-between"
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="PlusCircle" className="w-6 h-6 text-purple-400" /> New Bill</h3>
        <p className="text-white/70 text-sm mb-4">Effortlessly add and categorize new incoming bills.</p>
        <framerMotion.motion.button
          className="w-full px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168,85,247,0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          Create New Bill
        </framerMotion.motion.button>
      </GlassCard>
    </div>
  </framerMotion.motion.div>
);

const MaintenancePage = () => (
  <framerMotion.motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="min-h-[60vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black rounded-3xl p-8 border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
  >
    <h2 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 mb-8">Service & Upkeep</h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <GlassCard
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
      >
        <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="Tool" className="w-6 h-6 text-cyan-400" /> Open Requests</h3>
        <ul className="space-y-4">
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Leaky Faucet - Apt 101</span>
            <span className="text-sm font-medium text-yellow-400">Pending</span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">AC Repair - Unit B</span>
            <span className="text-sm font-medium text-red-400">Urgent</span>
          </framerMotion.motion.li>
          <framerMotion.motion.li whileHover={{ x: 5 }} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
            <span className="text-white/70">Light Fixture - Common Area</span>
            <span className="text-sm font-medium text-white/50">Scheduled</span>
          </framerMotion.motion.li>
        </ul>
        <framerMotion.motion.button
          className="mt-6 px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          View All Requests
        </framerMotion.motion.button>
      </GlassCard>
      <div className="grid grid-rows-2 gap-8">
        <GlassCard
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
          className="flex flex-col justify-between"
        >
          <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="PlusCircle" className="w-6 h-6 text-indigo-400" /> New Request</h3>
          <p className="text-white/70 text-sm mb-4">Submit a new maintenance request for any property.</p>
          <framerMotion.motion.button
            className="w-full px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            Create Request
          </framerMotion.motion.button>
        </GlassCard>
        <GlassCard
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.3 }}
          className="flex flex-col justify-between"
        >
          <h3 className="text-xl font-medium tracking-tight text-white/90 mb-4 flex items-center gap-2"><Icon name="Calendar" className="w-6 h-6 text-purple-400" /> Scheduled Tasks</h3>
          <p className="text-white/70 text-sm mb-4">Oversee upcoming preventative maintenance and inspections.</p>
          <framerMotion.motion.button
            className="w-full px-4 py-2 rounded-full text-sm font-medium tracking-tight bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] transition-colors duration-200"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View Schedule
          </framerMotion.motion.button>
        </GlassCard>
      </div>
    </div>
  </framerMotion.motion.div>
);


const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'properties':
        return <PropertiesPage />;
      case 'tenants':
        return <TenantsPage />;
      case 'rent':
        return <RentPage />;
      case 'bills':
        return <BillsPage />;
      case 'maintenance':
        return <MaintenancePage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans relative overflow-hidden">
      {/* Subtle radial gradient for visual depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black opacity-70"></div>

      <div className="relative z-10 p-8">
        {/* Global Navigation - Top Bar */}
        <framerMotion.motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
          className="flex justify-between items-center py-4 px-8 rounded-full bg-white/[0.05] backdrop-blur-3xl border border-white/[0.1] shadow-lg mb-12"
        >
          <div className="flex items-center gap-4">
            <Icon name="Building" className="w-7 h-7 text-indigo-400" />
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              EstateOS
            </h1>
          </div>
          <div className="flex gap-6">
            <NavItem page="dashboard" currentPage={currentPage} setCurrentPage={setCurrentPage}>Dashboard</NavItem>
            <NavItem page="properties" currentPage={currentPage} setCurrentPage={setCurrentPage}>Properties</NavItem>
            <NavItem page="tenants" currentPage={currentPage} setCurrentPage={setCurrentPage}>Tenants</NavItem>
            <NavItem page="rent" currentPage={currentPage} setCurrentPage={setCurrentPage}>Rent</NavItem>
            <NavItem page="bills" currentPage={currentPage} setCurrentPage={setCurrentPage}>Bills</NavItem>
            <NavItem page="maintenance" currentPage={currentPage} setCurrentPage={setCurrentPage}>Maintenance</NavItem>
          </div>
          <framerMotion.motion.button
            className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium tracking-tight shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,255,255,0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="Plus" className="inline-block mr-2 w-4 h-4" /> New Action
          </framerMotion.motion.button>
        </framerMotion.motion.nav>

        {/* Main Content Area - Renders current page */}
        {renderPage()}
      </div>
    </div>
  );
};
