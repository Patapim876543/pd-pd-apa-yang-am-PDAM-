"use client";

import React from 'react';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const router = useRouter();

  const handleLogout = () => {
    // Logika logout sederhana
    alert("Logging out... Sayonara!");
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#F2F2F7] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* --- DEKORASI LATAR (MANGA STYLE) --- */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-[-10%] right-[-5%] text-[20rem] font-black italic -rotate-12 select-none">SPEED</div>
        <div className="absolute bottom-[-5%] left-[-5%] text-[15rem] font-black italic rotate-12 select-none text-blue-600">極</div>
      </div>

      {/* --- KONTEN UTAMA --- */}
      <div className="relative z-10 w-full max-w-[500px] text-center">
        
        {/* Badge Status */}
        <div className="inline-block px-4 py-1.5 mb-6 bg-white border border-blue-100 rounded-full shadow-sm transform -rotate-1">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] italic">
            Driver Authenticated • 認証済み
          </span>
        </div>

        {/* Heading Utama */}
        <div className="relative mb-8">
          <h1 className="text-6xl md:text-7xl font-[1000] tracking-tighter italic">
            <span className="block text-black leading-none drop-shadow-[4px_4px_0_white]">WELCOME</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 -skew-x-12 mt-2">BACK!</span>
          </h1>
          
          {/* Aksen Garis Drift */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-1 bg-black rounded-full opacity-20"></div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-black rounded-full opacity-10"></div>
        </div>

        <p className="text-gray-500 font-medium mb-12 max-w-[300px] mx-auto text-sm leading-relaxed italic">
          Sistem PDAM siap digunakan. Kelola data dengan kecepatan maksimal tanpa hambatan.
        </p>

        {/* --- GRID MENU / ACTIONS --- */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <button className="group p-6 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-white hover:border-blue-400 transition-all hover:-translate-y-1">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black text-gray-400 uppercase italic">Admin</p>
              <p className="text-sm font-bold text-gray-800 tracking-tight">Manage Data</p>
            </div>
          </button>

          <button className="group p-6 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-white hover:border-blue-400 transition-all hover:-translate-y-1">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black text-gray-400 uppercase italic">Profile</p>
              <p className="text-sm font-bold text-gray-800 tracking-tight">User Info</p>
            </div>
          </button>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          className="px-8 py-3 bg-gray-900 text-white font-black text-xs uppercase tracking-widest italic rounded-full hover:bg-red-600 transition-colors active:scale-95 shadow-lg shadow-gray-300"
        >
          Quit Race [ 終了 ]
        </button>

      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-8 text-[10px] font-black text-gray-300 tracking-[0.5em] uppercase italic">
        Nibbas Racing Dev Group © 2026
      </div>
    </div>
  );
}