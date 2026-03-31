import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  CalendarPlus,
  Users,
  GraduationCap,
  TrendingUp,
  Send,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const classMetrics = [
  { class: "7A", avg: 3.6 },
  { class: "7B", avg: 3.9 },
  { class: "8A", avg: 4.1 },
  { class: "8B", avg: 3.5 },
  { class: "9A", avg: 4.2 },
  { class: "9B", avg: 3.8 },
  { class: "10A", avg: 4.3 },
  { class: "10B", avg: 3.7 },
  { class: "11A", avg: 4.0 },
  { class: "11B", avg: 3.9 },
];

const overviewCards = [
  { label: "Total Students", value: "1,247", icon: GraduationCap, change: "+23" },
  { label: "Active Teachers", value: "86", icon: Users, change: "+2" },
  { label: "Avg GPA", value: "3.92", icon: TrendingUp, change: "+0.1" },
  { label: "Attendance", value: "94.2%", icon: BarChart3, change: "+1.3%" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.div variants={item} className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">School Overview 🛡</h1>
          <p className="text-muted-foreground mt-1">System-wide analytics and management</p>
        </motion.div>

        {/* Overview Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {overviewCards.map((card, i) => (
            <motion.div key={i} variants={item} className="dashboard-card">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <card.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <span className="badge-good">{card.change}</span>
              </div>
              <span className="text-2xl font-bold text-foreground">{card.value}</span>
              <p className="text-xs text-muted-foreground mt-1">{card.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Global Analytics */}
          <motion.div variants={item} className="dashboard-card col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Performance by Class</h3>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classMetrics} barSize={28}>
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
                  <Bar
                    dataKey="avg"
                    fill="hsl(217, 91%, 53%)"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Notification Center */}
          <motion.div variants={item} className="dashboard-card">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Create Announcement</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Title</label>
                <input
                  type="text"
                  placeholder="Announcement title..."
                  className="w-full h-9 px-3 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  rows={3}
                  placeholder="Write your message..."
                  className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Audience</label>
                <div className="flex flex-wrap gap-2">
                  {["All Students", "Teachers", "Grade 10", "Grade 11"].map((aud) => (
                    <button
                      key={aud}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-muted/50 border border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
                    >
                      {aud}
                    </button>
                  ))}
                </div>
              </div>
              <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                <Send className="w-3.5 h-3.5" /> Send Announcement
              </button>
            </div>
          </motion.div>
        </div>

        {/* Schedule Management */}
        <motion.div variants={item} className="dashboard-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <CalendarPlus className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Schedule Management</h3>
                <p className="text-xs text-muted-foreground">Create and manage school-wide schedules with AI assistance</p>
              </div>
            </div>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-card-md">
              <CalendarPlus className="w-4 h-4" /> Create Schedule
            </button>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
