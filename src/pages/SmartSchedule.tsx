import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, CheckCircle, AlertTriangle } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const periods = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"];

const scheduleGrid: Record<string, Record<string, { subject: string; teacher: string; room: string; conflict?: boolean }>> = {
  Mon: {
    "08:00": { subject: "Math", teacher: "Karimova", room: "204" },
    "09:00": { subject: "Physics", teacher: "Serik", room: "301" },
    "10:00": { subject: "English", teacher: "Williams", room: "105" },
    "11:00": { subject: "History", teacher: "Akhmetov", room: "202" },
    "12:00": { subject: "Break", teacher: "", room: "" },
    "13:00": { subject: "CS", teacher: "Chen", room: "Lab 2" },
    "14:00": { subject: "PE", teacher: "Nurlan", room: "Gym" },
  },
  Tue: {
    "08:00": { subject: "Chemistry", teacher: "Dosanova", room: "303" },
    "09:00": { subject: "Math", teacher: "Karimova", room: "204" },
    "10:00": { subject: "Biology", teacher: "Talgat", room: "205", conflict: true },
    "11:00": { subject: "Art", teacher: "Merey", room: "108" },
    "12:00": { subject: "Break", teacher: "", room: "" },
    "13:00": { subject: "English", teacher: "Williams", room: "105" },
    "14:00": { subject: "Music", teacher: "Askar", room: "110" },
  },
  Wed: {
    "08:00": { subject: "Physics", teacher: "Serik", room: "301" },
    "09:00": { subject: "History", teacher: "Akhmetov", room: "202" },
    "10:00": { subject: "Math", teacher: "Karimova", room: "204" },
    "11:00": { subject: "CS", teacher: "Chen", room: "Lab 2" },
    "12:00": { subject: "Break", teacher: "", room: "" },
    "13:00": { subject: "Music", teacher: "Askar", room: "110" },
    "14:00": { subject: "Free", teacher: "", room: "" },
  },
  Thu: {
    "08:00": { subject: "English", teacher: "Williams", room: "105" },
    "09:00": { subject: "Chemistry", teacher: "Dosanova", room: "303" },
    "10:00": { subject: "PE", teacher: "Nurlan", room: "Gym" },
    "11:00": { subject: "Math", teacher: "Karimova", room: "204" },
    "12:00": { subject: "Break", teacher: "", room: "" },
    "13:00": { subject: "Biology", teacher: "Talgat", room: "205" },
    "14:00": { subject: "Art", teacher: "Merey", room: "108" },
  },
  Fri: {
    "08:00": { subject: "Math", teacher: "Karimova", room: "204" },
    "09:00": { subject: "Physics", teacher: "Serik", room: "301" },
    "10:00": { subject: "CS", teacher: "Chen", room: "Lab 2" },
    "11:00": { subject: "History", teacher: "Akhmetov", room: "202" },
    "12:00": { subject: "Break", teacher: "", room: "" },
    "13:00": { subject: "Free", teacher: "", room: "" },
    "14:00": { subject: "Free", teacher: "", room: "" },
  },
};

const constraints = [
  { label: "Ms. Karimova", detail: "Not available Fri afternoon", type: "teacher" },
  { label: "Room 301", detail: "Max 30 students", type: "room" },
  { label: "Lab 2", detail: "Available Mon-Thu only", type: "room" },
  { label: "Stream A", detail: "Advanced Math group", type: "group" },
  { label: "Stream B", detail: "Standard Science group", type: "group" },
];

export default function SmartSchedule() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate("/admin")}
            className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Smart Schedule Builder</h1>
            <p className="text-sm text-muted-foreground">AI-powered timetable generation with conflict detection</p>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Grid */}
          <div className="flex-1 dashboard-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-3 px-3 text-xs font-semibold text-muted-foreground">Time</th>
                  {days.map((d) => (
                    <th key={d} className="text-left py-3 px-3 text-xs font-semibold text-muted-foreground">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {periods.map((time) => (
                  <tr key={time} className="border-t border-border">
                    <td className="py-2 px-3 text-xs font-mono text-muted-foreground">{time}</td>
                    {days.map((day) => {
                      const cell = scheduleGrid[day]?.[time];
                      if (!cell) return <td key={day} className="py-2 px-3" />;
                      const isBreak = cell.subject === "Break";
                      const isFree = cell.subject === "Free";
                      return (
                        <td key={day} className="py-2 px-3">
                          <div
                            className={`rounded-xl px-3 py-2 text-xs ${
                              cell.conflict
                                ? "bg-destructive/10 border border-destructive/30"
                                : isBreak
                                ? "bg-muted/30"
                                : isFree
                                ? "bg-muted/20"
                                : "bg-primary/5 border border-primary/10"
                            }`}
                          >
                            <span className={`font-medium ${cell.conflict ? "text-destructive" : "text-foreground"}`}>
                              {cell.subject}
                            </span>
                            {cell.teacher && (
                              <span className="block text-[10px] text-muted-foreground mt-0.5">
                                {cell.teacher} · {cell.room}
                              </span>
                            )}
                            {cell.conflict && (
                              <span className="block text-[10px] text-destructive mt-0.5">⚠️ Room conflict</span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Panel */}
          <div className="w-72 space-y-4">
            <div className="dashboard-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Constraints</h3>
              <div className="space-y-2">
                {constraints.map((c, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                    <span className="text-xs font-medium text-foreground">{c.label}</span>
                    <span className="block text-[10px] text-muted-foreground">{c.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-card-md">
              <Sparkles className="w-4 h-4" /> Generate Schedule
            </button>

            <div className="dashboard-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Status</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle className="w-3.5 h-3.5 text-success" />
                  <span className="text-foreground">34 slots assigned</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <AlertTriangle className="w-3.5 h-3.5 text-warning" />
                  <span className="text-foreground">1 conflict detected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
