import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { AlertTriangle, Users, FileText, Sparkles } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

const riskStudents = [
  { name: "Nurlan K.", subject: "Physics", drop: -1.2, status: "critical" as const },
  { name: "Aisha M.", subject: "Mathematics", drop: -0.8, status: "critical" as const },
  { name: "Daulet S.", subject: "Chemistry", drop: -0.5, status: "warning" as const },
  { name: "Madina R.", subject: "English", drop: -0.3, status: "warning" as const },
  { name: "Timur A.", subject: "History", drop: -0.2, status: "warning" as const },
];

const topicData = [
  { name: "Algebra", value: 35 },
  { name: "Geometry", value: 25 },
  { name: "Calculus", value: 20 },
  { name: "Statistics", value: 20 },
];

const COLORS = [
  "hsl(217, 91%, 53%)",
  "hsl(217, 91%, 70%)",
  "hsl(217, 91%, 80%)",
  "hsl(214, 32%, 85%)",
];

const classData = [
  { class: "10A", avg: 4.1 },
  { class: "10B", avg: 3.8 },
  { class: "10C", avg: 3.9 },
  { class: "11A", avg: 4.3 },
  { class: "11B", avg: 3.7 },
  { class: "11C", avg: 4.0 },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function TeacherDashboard() {
  return (
    <DashboardLayout title="Teacher Dashboard">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.div variants={item} className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Welcome back, Ms. Karimova 👋</h1>
          <p className="text-muted-foreground mt-1">Your class analytics and student insights</p>
        </motion.div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Risk Students */}
          <motion.div variants={item} className="dashboard-card col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <h3 className="text-sm font-semibold text-foreground">At-Risk Students</h3>
              <span className="ml-auto badge-critical">{riskStudents.filter(s => s.status === "critical").length}</span>
            </div>
            <div className="space-y-2">
              {riskStudents.map((student, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                      student.status === "critical" ? "bg-destructive" : "bg-warning"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.subject}</p>
                  </div>
                  <span
                    className={`text-xs font-mono font-medium ${
                      student.status === "critical" ? "text-destructive" : "text-warning"
                    }`}
                  >
                    {student.drop}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Class Analytics */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Class Analytics</h3>
            </div>
            <div className="text-center mb-3">
              <span className="text-3xl font-bold text-foreground">3.8</span>
              <p className="text-xs text-muted-foreground mt-1">Average Score</p>
            </div>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topicData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={60}
                    dataKey="value"
                    stroke="none"
                  >
                    {topicData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(214, 32%, 91%)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {topicData.map((t, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                  {t.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Class Comparison */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Class Comparison</h3>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classData} barSize={24}>
                  <XAxis dataKey="class" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[3, 5]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(214, 32%, 91%)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="avg" fill="hsl(217, 91%, 53%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* AI Report Generator */}
        <motion.div variants={item} className="dashboard-card-highlight">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-foreground mb-1">AI Report Generator</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Generate comprehensive student performance reports with AI-powered insights and recommendations.
              </p>
              <div className="bg-card rounded-xl border border-border p-4 mb-4">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  "Class 10A shows consistent improvement in algebra (+12% avg), however 3 students
                  show declining performance in geometry. Recommended: targeted practice sessions for
                  spatial reasoning topics. Overall class engagement has increased by 8% this quarter."
                </p>
              </div>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                <FileText className="w-4 h-4" /> Generate Full Report
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
