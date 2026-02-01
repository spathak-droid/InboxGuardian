
"use client";

import { useSession, signOut } from "next-auth/react";
import { ShieldCheck, LogOut, User, Mail, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* App Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-900">Inbox Guardian</span>
          </Link>
          <button 
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 text-center">
          <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
            {session?.user?.image ? (
              <img src={session.user.image} alt="Profile" className="w-20 h-20 rounded-full border-4 border-white shadow-sm" />
            ) : (
              <User className="w-10 h-10 text-indigo-600" />
            )}
          </div>
          
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h1>
          <p className="text-slate-500 mb-8">You are successfully authenticated.</p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <User className="w-5 h-5 text-slate-400" />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Full Name</div>
                <div className="text-sm font-semibold text-slate-900">{session?.user?.name || "Guardian User"}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Mail className="w-5 h-5 text-slate-400" />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Email Address</div>
                <div className="text-sm font-semibold text-slate-900">{session?.user?.email}</div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400 mb-4 italic">
              Gmail analysis components will appear here in the next update.
            </p>
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
