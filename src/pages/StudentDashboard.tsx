import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import {
  TrendingUp,
  AlertTriangle,
  Play,
  ClipboardCheck,
  BookOpen,
  Zap,
  Award,
  Star,
  Clock,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";

const performanceData = [
  { month: "Sep", gpa: 3.8 },
  { month: "Oct", gpa: 3.9 },
  { month: "Nov", gpa: 4.0 },
  { month: "Dec", gpa: 3.7 },
  { month: "Jan", gpa: 4.1 },
  { month: "Feb", gpa: 4.2 },
];

const scheduleData = [
  { time: "08:00", subject: "Mathematics", teacher: "Ms. Karimova", room: "204" },
  { time: "09:00", subject: "Physics", teacher: "Mr. Serik", room: "301", substitution: true },
  { time: "10:00", subject: "English", teacher: "Ms. Williams", room: "105" },
  { time: "11:00", subject: "History", teacher: "Mr. Akhmetov", room: "202" },
  { time: "12:00", subject: "Lunch Break", teacher: "", room: "" },
  { time: "13:00", subject: "Computer Science", teacher: "Ms. Chen", room: "Lab 2" },
];

const knowledgeNodes = [
  { label: "Algebra", x: 20, y: 30, status: "good" as const },
  { label: "Geometry", x: 50, y: 20, status: "good" as const },
  { label: "Calculus", x: 80, y: 35, status: "warning" as const },
  { label: "Mechanics", x: 30, y: 65, status: "good" as const },
  { label: "Electro", x: 65, y: 60, status: "critical" as const },
  { label: "Optics", x: 85, y: 70, status: "warning" as const },
  { label: "Grammar", x: 15, y: 85, status: "good" as const },
  { label: "Writing", x: 50, y: 80, status: "good" as const },
];

const achievements = [
  { icon: "🏆", label: "Top 10%", color: "bg-warning/10" },
  { icon: "🔥", label: "7 Day Streak", color: "bg-destructive/10" },
  { icon: "📚", label: "Bookworm", color: "bg-primary/10" },
  { icon: "⭐", label: "Perfect Score", color: "bg-success/10" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function StudentDashboard() {
  return (
    <DashboardLayout title="Student Dashboard">
      <motion.div variants={container} initial="hidden" animate="show">
        {/* Greeting */}
        <motion.div variants={item} className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Hello, Assel 👋</h1>
          <p className="text-muted-foreground mt-1">Here's your academic overview for today</p>
        </motion.div>

        {/* Top Row */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Performance Card */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Current GPA</span>
              </div>
              <span className="badge-good">↑ 0.1</span>
            </div>
            <div className="flex items-end gap-4">
              <span className="text-4xl font-bold text-foreground">4.2</span>
              <div className="flex-1 h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="gpaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="gpa" stroke="hsl(217, 91%, 53%)" strokeWidth={2} fill="url(#gpaGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <span className="w-2 h-2 rounded-full bg-success mt-1" />
              <span className="text-xs text-muted-foreground">On track for honors</span>
            </div>
          </motion.div>

          {/* AI Tutor Card */}
          <motion.div variants={item} className="dashboard-card-highlight col-span-2">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-warning/15 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1">AI Learning Alert</h3>
                <p className="text-base font-medium text-foreground">
                  ⚠️ 78% chance you will drop in Physics
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Topic gap detected: <span className="font-medium text-foreground">Electrodynamics</span> — 3 concepts need review
                </p>
                <div className="flex gap-3 mt-4">
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                    <Play className="w-3.5 h-3.5" /> Watch Video
                  </button>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">
                    <ClipboardCheck className="w-3.5 h-3.5" /> Take Test
                  </button>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">
                    <BookOpen className="w-3.5 h-3.5" /> Review Topic
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Today's Schedule</h3>
            </div>
            <div className="space-y-2">
              {scheduleData.map((lesson, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2.5 rounded-xl text-sm ${
                    lesson.substitution
                      ? "bg-destructive/5 border border-destructive/20"
                      : "hover:bg-muted/50"
                  } transition-colors`}
                >
                  <span className="text-xs font-mono text-muted-foreground w-10">{lesson.time}</span>
                  <div className="flex-1">
                    <span className={`font-medium ${lesson.substitution ? "text-destructive" : "text-foreground"}`}>
                      {lesson.subject}
                    </span>
                    {lesson.teacher && (
                      <span className="text-xs text-muted-foreground block">{lesson.teacher} · {lesson.room}</span>
                    )}
                  </div>
                  {lesson.substitution && (
                    <span className="badge-critical text-[10px]">Sub</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Gamification */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-warning" />
              <h3 className="text-sm font-semibold text-foreground">Experience & Badges</h3>
            </div>

            {/* XP Bar */}
            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-foreground">Level 12</span>
                <span className="text-muted-foreground">2,450 / 3,000 XP</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000"
                  style={{ width: "82%" }}
                />
              </div>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((badge, i) => (
                <div
                  key={i}
                  className={`${badge.color} rounded-xl p-3 flex items-center gap-2.5 hover:scale-[1.02] transition-transform cursor-default`}
                >
                  <span className="text-xl">{badge.icon}</span>
                  <span className="text-xs font-medium text-foreground">{badge.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Star className="w-3.5 h-3.5 text-warning" />
              <span>Next reward: Custom avatar frame</span>
            </div>
          </motion.div>

          {/* Knowledge Graph */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Knowledge Graph</h3>
            </div>
            <div className="relative h-48 bg-muted/30 rounded-xl overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Connections */}
                {[
                  [0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [1, 4], [6, 7], [7, 4],
                ].map(([a, b], i) => (
                  <line
                    key={i}
                    x1={knowledgeNodes[a].x}
                    y1={knowledgeNodes[a].y}
                    x2={knowledgeNodes[b].x}
                    y2={knowledgeNodes[b].y}
                    stroke="hsl(214, 32%, 91%)"
                    strokeWidth="0.5"
                  />
                ))}
                {/* Nodes */}
                {knowledgeNodes.map((node, i) => (
                  <g key={i}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.status === "critical" ? 5 : node.status === "warning" ? 4 : 3.5}
                      fill={
                        node.status === "critical"
                          ? "hsl(0, 84%, 60%)"
                          : node.status === "warning"
                          ? "hsl(38, 92%, 50%)"
                          : "hsl(142, 71%, 45%)"
                      }
                      opacity={0.9}
                    />
                    <text
                      x={node.x}
                      y={node.y + 9}
                      textAnchor="middle"
                      className="text-[3.5px] fill-muted-foreground font-medium"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="flex gap-4 mt-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Strong</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Review</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive" /> Weak</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
