"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [Username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const url = `${process.env.NEXT_PUBLIC_KEY_BASE_URL}/admins`;
      const requestBody = { Username, phoneNumber, name, password };

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'App-Key': process.env.NEXT_PUBLIC_KEY_APP_KEY || '',
        },
        body: JSON.stringify(requestBody),
      });

      const responseData = await response.json();

      if (!response.ok) {
        alert(responseData.message || 'Gagal mendaftar');
        return;
      }

      alert('Berhasil Daftar!');
      router.push('/login');

    } catch (error) {
      console.error('Error:', error);
      alert('Koneksi bermasalah');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F7F2] p-4 font-sans overflow-hidden relative">
      <div className="relative w-full max-w-[350px] transform rotate-1 scale-90 sm:scale-100 transition-transform">
        
        {/* Dekorasi Kanji Hijau */}
        <div className="absolute -top-10 -right-8 z-30 text-5xl font-[1000] text-green-900 italic drop-shadow-[4px_4px_0_white] opacity-90">忍</div>

        <div className="relative bg-white/95 backdrop-blur-3xl rounded-[2rem] p-6 sm:p-8 shadow-[20px_20px_60px_rgba(5,150,105,0.1)] border border-green-50">
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-800 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-green-400/20">
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            </div>
            <h1 className="text-3xl font-black tracking-tighter flex items-center transform rotate-1">
              <span className="text-green-600 italic -skew-x-8 drop-shadow-[2px_2px_0px_rgba(22,163,74,1)]">JOIN</span>
              <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-tr -skew-x-20 from-emerald-600 via-green-400 to-emerald-900">TEAM</span>
            </h1>
          </div>

          {/* Form Register */}
          <form className="space-y-2.5 relative z-10" onSubmit={handleRegister}>
            <input 
              type="text" 
              placeholder="Name" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-100/60 border border-gray-200/40 rounded-xl focus:ring-2 focus:ring-green-400/50 outline-none text-gray-900 placeholder:text-gray-700 font-bold text-sm"
            />
            <input 
              type="text" 
              placeholder="Username" 
              required
              value={Username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-100/60 border border-gray-200/40 rounded-xl focus:ring-2 focus:ring-green-400/50 outline-none text-gray-900 placeholder:text-gray-700 font-bold text-sm"
            />
            <input 
              type="tel" 
              placeholder="Nomor Telepon" 
              required
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-100/60 border border-gray-200/40 rounded-xl focus:ring-2 focus:ring-green-400/50 outline-none text-gray-900 placeholder:text-gray-700 font-bold text-sm"
            />
            <input 
              type="password" 
              placeholder="Password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-100/60 border border-gray-200/40 rounded-xl focus:ring-2 focus:ring-green-400/50 outline-none text-gray-900 placeholder:text-gray-700 font-bold text-sm"
            />

            <button type="submit" className="group relative w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-[1000] rounded-xl shadow-lg shadow-green-200 active:scale-[0.96] transition-all duration-300 mt-2 overflow-hidden text-sm">
              <span className="relative z-10 italic tracking-widest">SIGN UP —&gt;</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col items-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight italic text-center">
              Already have account? <Link href="/login" className="text-green-600 font-black hover:underline ml-1">Login Here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}