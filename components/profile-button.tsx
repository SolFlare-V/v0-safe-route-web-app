"use client"

import { User } from "lucide-react"

interface ProfileButtonProps {
  userName: string
  userEmail?: string
  darkMode: boolean
  onClick: () => void
}

export function ProfileButton({ userName, userEmail, darkMode, onClick }: ProfileButtonProps) {
  // Extract initials from name
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 rounded-full border-2 transition-all hover:scale-105 active:scale-95 ${
        darkMode
          ? "bg-slate-800 border-slate-700 hover:border-indigo-500"
          : "bg-white border-slate-200 hover:border-indigo-500 shadow-lg"
      }`}
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-sm">
        {initials || <User size={20} />}
      </div>
      <div className="text-left hidden sm:block">
        <p className="font-black text-sm leading-tight">{userName}</p>
        {userEmail && <p className="text-xs opacity-60 leading-tight">{userEmail}</p>}
      </div>
    </button>
  )
}
