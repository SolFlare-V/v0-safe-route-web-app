"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Navigation, MessageCircle, Globe, Zap, CheckCircle } from "lucide-react"

export default function LandingPage() {
  const [darkMode] = useState(true)

  return (
    <div className={`min-h-screen ${darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-900"}`}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center space-y-8">
            {/* Logo/Brand */}
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  SafeRoute
                </span>
              </h1>
            </div>

            {/* Tagline */}
            <h2 className="text-3xl md:text-5xl font-black leading-tight max-w-4xl mx-auto">
              YOUR SMART TRANSIT ASSISTANT FOR SAFE, EFFICIENT TRAVEL
            </h2>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
              Real-time navigation, multilingual support, smart ticketing, and safety features all in one powerful app
            </p>

            {/* CTA Button */}
            <div className="flex items-center justify-center gap-4 pt-4">
              <Button
                onClick={() => (window.location.href = "/app")}
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-lg px-8 py-6 rounded-xl shadow-xl hover:shadow-2xl transition-all active:scale-95"
              >
                GET STARTED
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-3xl md:text-4xl font-black text-center mb-16">POWERFUL FEATURES</h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div
            className={`p-8 rounded-2xl border-2 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-6">
              <Navigation className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-black mb-3">REAL-TIME NAVIGATION</h4>
            <p className="text-slate-400">
              Live GPS tracking, route optimization, and turn-by-turn navigation for all transit modes
            </p>
          </div>

          {/* Feature 2 */}
          <div
            className={`p-8 rounded-2xl border-2 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-black mb-3">SAFETY FIRST</h4>
            <p className="text-slate-400">
              Emergency SOS, safety ratings, night-safe routes, and real-time security alerts
            </p>
          </div>

          {/* Feature 3 */}
          <div
            className={`p-8 rounded-2xl border-2 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
              <Globe className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-black mb-3">MULTILINGUAL SUPPORT</h4>
            <p className="text-slate-400">
              Navigate in English, Tamil, Hindi, or Telugu with real-time translations and voice support
            </p>
          </div>

          {/* Feature 4 */}
          <div
            className={`p-8 rounded-2xl border-2 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center mb-6">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-black mb-3">AI CHATBOT ASSISTANT</h4>
            <p className="text-slate-400">
              Voice and text chat in multiple languages for instant route help and travel assistance
            </p>
          </div>

          {/* Feature 5 */}
          <div
            className={`p-8 rounded-2xl border-2 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-black mb-3">SMART TICKETING</h4>
            <p className="text-slate-400">
              Digital passes, QR codes, offline ticket access, and seamless booking experience
            </p>
          </div>

          {/* Feature 6 */}
          <div
            className={`p-8 rounded-2xl border-2 ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-xl flex items-center justify-center mb-6">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-black mb-3">LIVE SCHEDULES</h4>
            <p className="text-slate-400">
              Real-time schedule updates, delays, arrivals, and route frequency information
            </p>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className={`py-20 ${darkMode ? "bg-slate-900/50" : "bg-slate-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl md:text-4xl font-black text-center mb-16">HOW IT WORKS</h3>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-3xl font-black text-white mx-auto">
                1
              </div>
              <h4 className="text-xl font-black">SIGN IN & SET PREFERENCES</h4>
              <p className="text-slate-400">
                Create your profile, choose your language, and set your travel preferences
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-3xl font-black text-white mx-auto">
                2
              </div>
              <h4 className="text-xl font-black">SEARCH & BOOK</h4>
              <p className="text-slate-400">Find the safest, cheapest, or fastest route and book your ride instantly</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-600 to-red-600 rounded-full flex items-center justify-center text-3xl font-black text-white mx-auto">
                3
              </div>
              <h4 className="text-xl font-black">TRAVEL SAFELY</h4>
              <p className="text-slate-400">Track your ride in real-time with emergency SOS always available</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          className={`p-12 rounded-3xl border-2 text-center ${darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}
        >
          <h3 className="text-3xl md:text-4xl font-black mb-6">READY TO TRAVEL SAFER?</h3>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust SafeRoute for their daily commute
          </p>
          <Button
            onClick={() => (window.location.href = "/app")}
            size="lg"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-lg px-8 py-6 rounded-xl shadow-xl hover:shadow-2xl transition-all active:scale-95"
          >
            LAUNCH APP
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className={`border-t py-12 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
          <p className="text-sm">© 2025 SafeRoute. All rights reserved. Making transit safer for everyone.</p>
        </div>
      </div>
    </div>
  )
}
