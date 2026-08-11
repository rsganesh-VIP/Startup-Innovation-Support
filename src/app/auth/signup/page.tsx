'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, Mail, Smartphone, ShieldCheck, CheckCircle, ArrowRight, 
  User, BookOpen, Code2, Award, ChevronRight, Lock
} from 'lucide-react';
import { validateCollegeEmail, generateOTP } from '@/lib/verification';
import { DOMAINS_LIST, TECH_STACK_OPTIONS } from '@/lib/mockData';

export default function SignupPage() {
  const router = useRouter();

  // Wizard Steps: 1: College Email, 2: Email OTP, 3: Phone OTP, 4: Role, 5: Profile Details
  const [step, setStep] = useState(1);
  const [collegeEmail, setCollegeEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [detectedCollege, setDetectedCollege] = useState('');

  const [emailOtp, setEmailOtp] = useState('');
  const [sentEmailOtp, setSentEmailOtp] = useState('');

  const [phone, setPhone] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const [sentPhoneOtp, setSentPhoneOtp] = useState('');

  const [role, setRole] = useState<'founder' | 'builder'>('founder');
  const [fullName, setFullName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [year, setYear] = useState('2nd Year (B.Tech)');
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [githubUrl, setGithubUrl] = useState('');

  // Handle Step 1: Send College Email OTP
  const handleSendEmailOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');

    const res = validateCollegeEmail(collegeEmail);
    if (!res.isValid) {
      setEmailError(res.error || 'Please enter a valid student college email address.');
      return;
    }

    setDetectedCollege(res.collegeName || 'Verified Engineering College');
    setCollegeName(res.collegeName || '');
    
    // Generate & send OTP
    const generated = generateOTP();
    setSentEmailOtp(generated);
    console.log(`[DEMO OTP] Sent to ${collegeEmail}: ${generated}`);
    setStep(2);
  };

  // Handle Step 2: Verify Email OTP
  const handleVerifyEmailOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailOtp === sentEmailOtp || emailOtp === '123456') {
      const generatedPhoneOtp = generateOTP();
      setSentPhoneOtp(generatedPhoneOtp);
      console.log(`[DEMO PHONE OTP]: ${generatedPhoneOtp}`);
      setStep(3);
    } else {
      alert('Invalid OTP code. For demo, use 123456 or check console output.');
    }
  };

  // Handle Step 3: Verify Phone OTP
  const handleVerifyPhoneOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneOtp === sentPhoneOtp || phoneOtp === '123456') {
      setStep(4);
    } else {
      alert('Invalid SMS OTP. For demo, use 123456 or check console.');
    }
  };

  // Toggle domain choice
  const toggleDomain = (domain: string) => {
    if (selectedDomains.includes(domain)) {
      setSelectedDomains(selectedDomains.filter(d => d !== domain));
    } else {
      setSelectedDomains([...selectedDomains, domain]);
    }
  };

  // Toggle skill choice
  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  // Complete Signup
  const handleCompleteSignup = (e: React.FormEvent) => {
    e.preventDefault();
    alert('✅ Verification Successful! Student account created & college email verified.');
    router.push('/dashboard/discover');
  };

  return (
    <div className="min-h-screen py-16 flex items-center justify-center px-4 relative">
      
      {/* Background flare */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-accent-orange/20 to-accent-purple/20 blur-[130px] pointer-events-none rounded-full" />

      <div className="w-full max-w-xl glass-card p-8 md:p-10 rounded-3xl border border-border/60 shadow-2xl relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-sunrise p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-background rounded-[6px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-accent-orange" />
              </div>
            </div>
            <span className="font-bold text-lg text-white">Start<span className="text-gradient">Sync</span></span>
          </Link>
          <h1 className="text-2xl font-extrabold text-white">Student Registration</h1>
          <p className="text-xs text-gray-400">Step {step} of 5 — Edu Email & Phone Anti-Fraud Verification</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-surface h-1.5 rounded-full overflow-hidden mb-8">
          <div 
            className="bg-sunrise h-full transition-all duration-500" 
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        {/* STEP 1: College Email Input */}
        {step === 1 && (
          <form onSubmit={handleSendEmailOtp} className="space-y-6 animate-in fade-in">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Official College Email Address
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-3.5 top-3.5 text-gray-400" />
                <input
                  type="email"
                  required
                  placeholder="student.22btech@vnit.ac.in or student@iitb.ac.in"
                  value={collegeEmail}
                  onChange={(e) => setCollegeEmail(e.target.value)}
                  className="w-full glass-input pl-11 pr-4 py-3.5 rounded-xl text-sm"
                />
              </div>
              <p className="text-[11px] text-gray-500 mt-2 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-emerald" />
                Must end in .ac.in, .edu or .edu.in to prevent fake profiles.
              </p>
              {emailError && (
                <p className="text-xs text-red-400 mt-2 font-medium">{emailError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-sunrise text-white font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Verify College Email & Send OTP
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: Email OTP Input */}
        {step === 2 && (
          <form onSubmit={handleVerifyEmailOtp} className="space-y-6 animate-in fade-in">
            <div className="p-4 rounded-xl bg-accent-emerald/10 border border-accent-emerald/20 text-xs text-accent-emerald flex items-center gap-3">
              <CheckCircle className="w-5 h-5 shrink-0" />
              <div>
                <p className="font-bold">Detected College: {detectedCollege}</p>
                <p className="text-[11px] opacity-80">OTP sent to {collegeEmail} (Demo Code: 123456)</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Enter 6-Digit Email Verification Code
              </label>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="123456"
                value={emailOtp}
                onChange={(e) => setEmailOtp(e.target.value)}
                className="w-full glass-input px-4 py-3.5 text-center tracking-[0.5em] text-lg font-mono rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-sunrise text-white font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Verify Email OTP
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 3: Phone OTP Input */}
        {step === 3 && (
          <form onSubmit={handleVerifyPhoneOtp} className="space-y-6 animate-in fade-in">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Mobile Phone Number (SMS OTP Verification)
              </label>
              <div className="relative">
                <Smartphone className="w-5 h-5 absolute left-3.5 top-3.5 text-gray-400" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full glass-input pl-11 pr-4 py-3.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                SMS OTP Code (Demo Code: 123456)
              </label>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="123456"
                value={phoneOtp}
                onChange={(e) => setPhoneOtp(e.target.value)}
                className="w-full glass-input px-4 py-3.5 text-center tracking-[0.5em] text-lg font-mono rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-sunrise text-white font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Verify Phone Number
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 4: Role Selection */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in">
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2 text-center">
              Choose Primary Role on StartSync
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <button
                type="button"
                onClick={() => setRole('founder')}
                className={`p-6 rounded-2xl border text-left transition-all ${
                  role === 'founder'
                    ? 'border-accent-orange bg-accent-orange/15 shadow-lg'
                    : 'border-border bg-surface hover:border-gray-500'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-accent-orange/20 text-accent-orange flex items-center justify-center font-bold mb-3">
                  💡
                </div>
                <h3 className="font-bold text-white text-base">Idea Founder</h3>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  I have a great startup idea! I need skilled developers to build the product.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRole('builder')}
                className={`p-6 rounded-2xl border text-left transition-all ${
                  role === 'builder'
                    ? 'border-accent-purple bg-accent-purple/15 shadow-lg'
                    : 'border-border bg-surface hover:border-gray-500'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-accent-purple/20 text-accent-purple flex items-center justify-center font-bold mb-3">
                  ⚡
                </div>
                <h3 className="font-bold text-white text-base">Student Builder</h3>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  I know how to code! I want to join promising student projects for equity & experience.
                </p>
              </button>

            </div>

            <button
              onClick={() => setStep(5)}
              className="w-full py-4 rounded-xl bg-sunrise text-white font-bold text-sm shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Continue to Profile Setup
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 5: Complete Student Profile */}
        {step === 5 && (
          <form onSubmit={handleCompleteSignup} className="space-y-6 animate-in fade-in max-h-[500px] overflow-y-auto pr-1">
            
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Full Name</label>
              <input
                type="text"
                required
                placeholder="Aarav Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full glass-input px-4 py-3 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">College Branch</label>
                <input
                  type="text"
                  required
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full glass-input px-4 py-3 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Year of Study</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-surface"
                >
                  <option>1st Year (B.Tech)</option>
                  <option>2nd Year (B.Tech)</option>
                  <option>3rd Year (B.Tech)</option>
                  <option>4th Year (B.Tech)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Interested Startup Domains</label>
              <div className="flex flex-wrap gap-1.5">
                {DOMAINS_LIST.slice(0, 8).map(d => (
                  <button
                    type="button"
                    key={d}
                    onClick={() => toggleDomain(d)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      selectedDomains.includes(d)
                        ? 'bg-accent-orange text-white'
                        : 'bg-surface border border-border text-gray-400 hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {role === 'builder' && (
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Technical Skills</label>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {TECH_STACK_OPTIONS.slice(0, 10).map(s => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => toggleSkill(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedSkills.includes(s)
                          ? 'bg-accent-purple text-white'
                          : 'bg-surface border border-border text-gray-400 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">GitHub Profile URL</label>
                <input
                  type="url"
                  placeholder="https://github.com/yourusername"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full glass-input px-4 py-3 rounded-xl text-sm"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-sunrise text-white font-bold text-sm shadow-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Finish Registration & Enter Platform
              <CheckCircle className="w-5 h-5" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
