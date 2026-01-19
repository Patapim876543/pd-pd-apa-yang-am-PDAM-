"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [Username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const url = `${process.env.NEXT_PUBLIC_KEY_BASE_URL}/admins/login`; // Endpoint login biasanya /login
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'App-Key': process.env.NEXT_PUBLIC_KEY_APP_KEY || '',
        },
        body: JSON.stringify({ Username, password }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        alert(responseData.message || 'Gagal masuk. Cek kembali username/password.');
        return;
      }

      alert('Login Berhasil!');
      router.push('/dashboard'); // Pindah ke dashboard setelah berhasil

    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan koneksi ke server');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F2F7] p-4 font-sans overflow-hidden relative">
      <div className="relative w-full max-w-[350px] transform -rotate-2 scale-90 sm:scale-100 transition-transform">
        
        {/* Dekorasi Manga */}
        <div className="absolute -top-10 -left-8 z-30 pointer-events-none select-none text-5xl font-[1000] text-black italic drop-shadow-[4px_4px_0_white] opacity-90">速</div>

        <div className="relative bg-white/90 backdrop-blur-3xl rounded-[2rem] p-6 sm:p-8 shadow-[20px_20px_60px_rgba(0,0,0,0.08)] border border-white/50">
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-gray-300 to-gray-800 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-gray-400/20">
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            </div>
            <h1 className="text-3xl font-black tracking-tighter flex items-center transform -rotate-1">
              <span className="text-blue-600 italic -skew-x-8 drop-shadow-[2px_2px_0px_rgba(37,99,235,1)]">HOLA</span>
              <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-tr -skew-x-20 from-gray-400 via-gray-100 to-gray-900">NIBBAS</span>
            </h1>
          </div>

          {/* Form Login */}
          <form className="space-y-3 relative z-10" onSubmit={handleLogin}>
            <input 
              type="text" 
              placeholder="Username" 
              required
              value={Username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-200/80 border border-gray-300/50 rounded-xl focus:ring-2 focus:ring-blue-500/50 outline-none text-gray-800 placeholder:text-gray-500 font-bold text-sm"
            />
            <input 
              type="password" 
              placeholder="Password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-200/80 border border-gray-300/50 rounded-xl focus:ring-2 focus:ring-blue-500/50 outline-none text-gray-800 placeholder:text-gray-500 font-bold text-sm"
            />
            
            <button type="submit" className="group relative w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl shadow-lg shadow-blue-300 active:scale-[0.96] transition-all duration-300 mt-2 overflow-hidden text-sm">
              <span className="relative z-10 italic tracking-widest">LOGIN —&gt;</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
          </form>

          <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col items-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight italic text-center">
              New User? <Link href="/register" className="text-blue-600 font-black hover:underline ml-1">Register Now</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}