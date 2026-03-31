import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap } from "lucide-react";

const topStudents = [
  { name: "Assel T.", class: "11A", gpa: 4.8, emoji: "🥇" },
  { name: "Nurbol K.", class: "10A", gpa: 4.7, emoji: "🥈" },
  { name: "Madina R.", class: "11B", gpa: 4.6, emoji: "🥉" },
  { name: "Timur A.", class: "10B", gpa: 4.5, emoji: "⭐" },
  { name: "Aisha M.", class: "9A", gpa: 4.5, emoji: "⭐" },
];

const scheduleChanges = [
  "Physics (10A): Room changed to 305 — Mr. Serik",
  "English (11B): Cancelled — Ms. Williams absent",
  "Math (9A): Substitution — Ms. Dosanova replacing Ms. Karimova",
];

const announcements = [
  "Spring Science Fair registration open until April 15",
  "Parent-Teacher conference scheduled for April 20-21",
  "New library books available — see updated catalog online",
  "School basketball team advances to regional finals! 🏀",
];

const events = [
  { date: "Apr 5", title: "Math Olympiad — Regional Round" },
  { date: "Apr 12", title: "Career Day — Guest speakers" },
  { date: "Apr 15", title: "Science Fair Submission Deadline" },
  { date: "Apr 20", title: "Parent-Teacher Conference" },
];

export default function KioskMode() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-foreground text-primary-foreground p-10 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
            <GraduationCap className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Aqbobek Lyceum</h1>
            <p className="text-sm opacity-60">Information Display</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold font-mono tracking-tight">
            {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
          </p>
          <p className="text-sm opacity-60">
            {time.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Top Students */}
        <div className="rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 p-6">
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            🏆 Top Students Today
          </h2>
          <div className="space-y-4">
            {topStudents.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex items-center gap-3"
              >
                <span className="text-xl">{s.emoji}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs opacity-50">{s.class}</p>
                </div>
                <span className="text-sm font-bold">{s.gpa}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Schedule Changes */}
        <div className="rounded-2xl bg-destructive/10 border border-destructive/20 p-6">
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            📋 Schedule Changes
          </h2>
          <div className="space-y-3">
            {scheduleChanges.map((change, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="p-3 rounded-xl bg-primary-foreground/5 text-sm leading-relaxed"
              >
                {change}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="rounded-2xl bg-primary/10 border border-primary/20 p-6">
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            📢 Announcements
          </h2>
          <div className="space-y-3">
            {announcements.map((ann, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="p-3 rounded-xl bg-primary-foreground/5 text-sm leading-relaxed"
              >
                {ann}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Events */}
        <div className="rounded-2xl bg-success/10 border border-success/20 p-6">
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            📅 Upcoming Events
          </h2>
          <div className="space-y-3">
            {events.map((ev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-3 items-start"
              >
                <span className="text-xs font-mono font-bold bg-primary-foreground/10 px-2.5 py-1 rounded-lg flex-shrink-0">
                  {ev.date}
                </span>
                <span className="text-sm leading-relaxed">{ev.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
