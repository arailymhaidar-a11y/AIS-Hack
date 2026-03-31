import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { TrendingUp, Brain, Calendar, Award } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const performanceData = [
  { week: "W1", gpa: 3.9 },
  { week: "W2", gpa: 4.0 },
  { week: "W3", gpa: 3.8 },
  { week: "W4", gpa: 4.1 },
  { week: "W5", gpa: 4.0 },
  { week: "W6", gpa: 4.2 },
];

const weeklySchedule = [
  { day: "Mon", subjects: ["Math", "Physics", "English", "PE", "History"] },
  { day: "Tue", subjects: ["Chemistry", "Math", "Biology", "Art", "English"] },
  { day: "Wed", subjects: ["Physics", "History", "Math", "CS", "Music"] },
  { day: "Thu", subjects: ["English", "Chemistry", "PE", "Math", "Biology"] },
  { day: "Fri", subjects: ["Math", "Physics", "CS", "History", "Free"] },
];

const badges = [
  { icon: "🥇", label: "Math Champion" },
  { icon: "📖", label: "Avid Reader" },
  { icon: "🎯", label: "Perfect Attendance" },
  { icon: "💡", label: "Problem Solver" },
  { icon: "🌟", label: "Star Student" },
  { icon: "🏅", label: "Science Fair" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function ParentDashboard() {
  return (
    <DashboardLayout title="Parent Dashboard">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.div variants={item} className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Good afternoon 👋</h1>
          <p className="text-muted-foreground mt-1">Assel's weekly summary and performance</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Child Performance */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Child Performance</h3>
              <span className="ml-auto badge-good">Improving</span>
            </div>
            <div className="flex items-end gap-6">
              <div>
                <span className="text-4xl font-bold text-foreground">4.2</span>
                <p className="text-xs text-muted-foreground mt-1">Current GPA</p>
              </div>
              <div className="flex-1 h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="parentGpaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(217, 91%, 53%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="week" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[3.5, 4.5]} hide />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(0, 0%, 100%)",
                        border: "1px solid hsl(214, 32%, 91%)",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Area type="monotone" dataKey="gpa" stroke="hsl(217, 91%, 53%)" strokeWidth={2} fill="url(#parentGpaGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Weekly AI Summary */}
          <motion.div variants={item} className="dashboard-card-highlight">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Weekly AI Summary</h3>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 space-y-3">
              <p className="text-sm text-foreground leading-relaxed">
                Your child <span className="font-semibold">improved in Algebra</span> this week with a 
                score increase of +0.3 points. However, she{" "}
                <span className="font-semibold text-destructive">missed 2 History classes</span> and 
                has a pending Physics assignment due Friday.
              </p>
              <div className="flex gap-4 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-success" /> 5 subjects improving
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-warning" /> 1 needs attention
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-destructive" /> 2 absences
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Weekly Schedule */}
          <motion.div variants={item} className="dashboard-card col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Weekly Schedule</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Time</th>
                    {weeklySchedule.map((d) => (
                      <th key={d.day} className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">
                        {d.day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2, 3, 4].map((slot) => (
                    <tr key={slot} className="border-t border-border">
                      <td className="py-2.5 px-3 text-xs text-muted-foreground font-mono">
                        {`${8 + slot}:00`}
                      </td>
                      {weeklySchedule.map((d) => (
                        <td key={d.day} className="py-2.5 px-3">
                          <span className="text-xs font-medium text-foreground bg-muted/50 px-2.5 py-1 rounded-lg">
                            {d.subjects[slot]}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 text-warning" />
              <h3 className="text-sm font-semibold text-foreground">Achievements</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="bg-muted/50 rounded-xl p-3 flex flex-col items-center gap-1.5 hover:scale-[1.03] transition-transform cursor-default"
                >
                  <span className="text-2xl">{badge.icon}</span>
                  <span className="text-[11px] font-medium text-foreground text-center">{badge.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
