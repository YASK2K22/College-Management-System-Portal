import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  Home,
  Inbox,
  LayoutDashboard,
  LineChart,
  LogIn,
  MessageCircle,
  NotebookPen,
  Plus,
  Search,
  Timer,
  Upload,
  UserRound,
  AlertTriangle,
  Trash2,
  Save,
  Link2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/toaster";
import { toast } from "sonner";
import { ResponsiveContainer, Line, LineChart as RLineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

/**
 * STUDENT HUB – Single-file React prototype
 * - TailwindCSS + shadcn/ui + Lucide + Framer Motion + Recharts
 * - LocalStorage persistence (no backend yet)
 * - Modules: Dashboard, Attendance (with 75% predictor), Timetable, Projects/Deadlines,
 *   Tasks, Documents (meta only), Mail/Leave templates, Quick Links (college login),
 *   CGPA Analyzer, Job Search (mock), Chatbot (rule-based)
 *
 * Notes
 * - This is a functional starter; you can split into routes later (Next.js/React Router).
 * - Replace mocks with real APIs when backend is ready.
 */

// ---------- Utilities ----------
const ls = {
  get: (k, fallback) => {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

const prettyDate = (d) => new Date(d).toLocaleDateString();
const id = () => Math.random().toString(36).slice(2, 9);

// ---------- App ----------
export default function StudentHub() {
  const [section, setSection] = useState("dashboard");
  const [dark, setDark] = useState(ls.get("pref-theme", false));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    ls.set("pref-theme", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
      <Toaster richColors position="top-right" />
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-neutral-900/70 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <GraduationCap className="w-6 h-6" />
          <span className="font-semibold text-lg">Student Hub</span>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} title="Toggle theme">
              <SunMoonIcon dark={dark} />
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => window.print()}>
              <FileText className="w-4 h-4" /> Export / Print
            </Button>
            <AvatarButton />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[260px_1fr] gap-6">
        <Sidebar section={section} setSection={setSection} />
        <main>
          {section === "dashboard" && <Dashboard />}
          {section === "attendance" && <Attendance />}
          {section === "timetable" && <Timetable />}
          {section === "projects" && <Projects />}
          {section === "tasks" && <Tasks />}
          {section === "documents" && <Documents />}
          {section === "mail" && <MailLeave />}]
          {section === "links" && <QuickLinks />}
          {section === "cgpa" && <CGPA />}
          {section === "jobs" && <Jobs />}
          {section === "chatbot" && <Chatbot setSection={setSection} />}
        </main>
      </div>
    </div>
  );
}

function SunMoonIcon({ dark }) {
  return dark ? (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-current">
      <path d="M21.64 13A9 9 0 1 1 11 2.36 7 7 0 1 0 21.64 13z" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-current">
      <path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.8 1.8-1.8zM1 13h3v-2H1v2zm10 10h2v-3h-2v3zm9-10v-2h-3v2h3zm-3.24 7.16l1.8 1.8 1.79-1.8-1.79-1.79-1.8 1.79zM12 6a6 6 0 100 12A6 6 0 0012 6zM4 12a8 8 0 118 8 8 8 0 01-8-8z" />
    </svg>
  );
}

// ---------- Sidebar ----------
function Sidebar({ section, setSection }) {
  const items = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "attendance", label: "Attendance", icon: <Calendar className="w-4 h-4" /> },
    { id: "timetable", label: "Timetable", icon: <Timer className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <NotebookPen className="w-4 h-4" /> },
    { id: "tasks", label: "Tasks", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "documents", label: "Documents", icon: <Upload className="w-4 h-4" /> },
    { id: "mail", label: "Mail / Leave", icon: <Inbox className="w-4 h-4" /> },
    { id: "links", label: "Quick Links", icon: <Link2 className="w-4 h-4" /> },
    { id: "cgpa", label: "CGPA", icon: <LineChart className="w-4 h-4" /> },
    { id: "jobs", label: "Jobs", icon: <Search className="w-4 h-4" /> },
    { id: "chatbot", label: "Chatbot", icon: <MessageCircle className="w-4 h-4" /> },
  ];
  return (
    <aside className="h-fit md:sticky md:top-20">
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Navigation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          {items.map((it) => (
            <Button
              key={it.id}
              variant={section === it.id ? "default" : "ghost"}
              className="w-full justify-start gap-2"
              onClick={() => setSection(it.id)}
            >
              {it.icon}
              {it.label}
            </Button>
          ))}
        </CardContent>
      </Card>
    </aside>
  );
}

// ---------- Avatar ----------
function AvatarButton() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" className="gap-2">
          <UserRound className="w-4 h-4" /> My Account
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => toast.info("Profile coming soon")}>Profile</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.info("Settings coming soon")}>Settings</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.success("Signed out (mock)")}>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ---------- Dashboard ----------
function Dashboard() {
  const att = ls.get("attendance", { total: 0, present: 0 });
  const tasks = ls.get("tasks", []);
  const projects = ls.get("projects", []);
  const nextDeadlines = [...projects]
    .filter((p) => p.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  const attendancePct = att.total > 0 ? Math.round((att.present / att.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard title="Attendance" value={`${attendancePct}%`} icon={<Calendar className="w-4 h-4" />} note={`${att.present}/${att.total} days`} warn={attendancePct < 75} />
        <StatCard title="Open Tasks" value={tasks.filter((t) => !t.done).length} icon={<ClipboardList className="w-4 h-4" />} note={`${tasks.length} total`} />
        <StatCard title="Projects" value={projects.length} icon={<NotebookPen className="w-4 h-4" />} note={nextDeadlines[0] ? `Next: ${nextDeadlines[0].title} – ${prettyDate(nextDeadlines[0].deadline)}` : "No upcoming"} />
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <DialogNewTask />
          <DialogNewProject />
          <DialogQuickAttendance />
          <DialogQuickTimetable />
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon, note, warn }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">{icon}{title}</CardTitle>
        {warn && <Badge variant="destructive" className="gap-1"><AlertTriangle className="w-3 h-3" /> Under 75%</Badge>}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold">{value}</div>
        <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{note}</div>
      </CardContent>
    </Card>
  );
}

// ---------- Attendance ----------
function Attendance() {
  const [state, setState] = useState(ls.get("attendance", { total: 0, present: 0 }));
  useEffect(() => ls.set("attendance", state), [state]);

  const pct = state.total > 0 ? Math.round((state.present / state.total) * 100) : 0;

  const neededToReach75 = useMemo(() => {
    const { present, total } = state;
    if (total === 0) return 0;
    if (present / total >= 0.75) return 0;
    // find x such that (present + x) / (total + x) >= 0.75
    let x = Math.ceil((0.75 * total - present) / (1 - 0.75));
    return Math.max(0, x);
  }, [state]);

  const canSkipAndStay75 = useMemo(() => {
    const { present, total } = state;
    // find s such that present / (total + s) >= 0.75 -> s <= (present/0.75) - total
    const s = Math.floor(present / 0.75 - total);
    return Math.max(0, s);
  }, [state]);

  const trend = useMemo(() => {
    const days = 12;
    const arr = Array.from({ length: days }, (_, i) => ({
      name: `W${i + 1}`,
      pct: Math.max(50, Math.min(100, pct + (i - days / 2)))
    }));
    return arr;
  }, [pct]);

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Attendance Calculator</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-4 gap-4 items-end">
          <div>
            <Label>Total Classes</Label>
            <Input type="number" min={0} value={state.total} onChange={(e) => setState((s) => ({ ...s, total: Number(e.target.value) }))} />
          </div>
          <div>
            <Label>Classes Attended</Label>
            <Input type="number" min={0} value={state.present} onChange={(e) => setState((s) => ({ ...s, present: Number(e.target.value) }))} />
          </div>
          <div className="md:col-span-2 flex items-center gap-3">
            <Badge className={`text-base ${pct < 75 ? "bg-red-500" : "bg-green-600"}`}>{pct}%</Badge>
            <div className="text-sm text-neutral-500">{state.present}/{state.total} attended</div>
          </div>
          <div className="md:col-span-2">
            <div className="text-sm">Need <b>{neededToReach75}</b> more consecutive presents to reach 75%.</div>
            <div className="text-sm">You can skip <b>{canSkipAndStay75}</b> classes and still stay ≥ 75%.</div>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <Button onClick={() => setState({ total: 0, present: 0 })} variant="secondary">Reset</Button>
            <Button onClick={() => toast.success("Attendance saved")}>Save</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Attendance Trend</CardTitle></CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RLineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="pct" strokeWidth={3} dot={false} />
              </RLineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Timetable ----------
function Timetable() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const slots = ["8-9", "9-10", "10-11", "11-12", "12-1", "2-3", "3-4", "4-5"];
  const [table, setTable] = useState(ls.get("timetable", {}));
  useEffect(() => ls.set("timetable", table), [table]);

  const update = (d, s, val) => setTable((t) => ({ ...t, [d]: { ...(t[d] || {}), [s]: val } }));

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Weekly Timetable</CardTitle></CardHeader>
        <CardContent className="overflow-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="text-left p-2">Day</th>
                {slots.map((s) => (
                  <th key={s} className="p-2 text-left">{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((d) => (
                <tr key={d} className="border-t">
                  <td className="p-2 font-medium">{d}</td>
                  {slots.map((s) => (
                    <td key={s} className="p-1">
                      <Input
                        placeholder="Subject / Room"
                        value={table?.[d]?.[s] || ""}
                        onChange={(e) => update(d, s, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex gap-2 mt-4">
            <Button onClick={() => { setTable({}); toast.success("Timetable cleared"); }} variant="secondary">Clear</Button>
            <Button onClick={() => toast.success("Timetable saved")}>Save</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Projects / Deadlines ----------
function Projects() {
  const [items, setItems] = useState(ls.get("projects", []));
  useEffect(() => ls.set("projects", items), [items]);

  const [form, setForm] = useState({ title: "", course: "", deadline: "", notes: "" });

  const add = () => {
    if (!form.title) return toast.error("Title required");
    setItems((arr) => [{ id: id(), ...form, progress: 0, done: false }, ...arr]);
    setForm({ title: "", course: "", deadline: "", notes: "" });
  };

  const toggle = (pid, key, val) => setItems((arr) => arr.map((p) => (p.id === pid ? { ...p, [key]: val } : p)));
  const del = (pid) => setItems((arr) => arr.filter((p) => p.id !== pid));

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Projects & Deadlines</CardTitle></CardHeader>
        <CardContent className="grid md:grid-cols-4 gap-4">
          <div className="md:col-span-3 grid md:grid-cols-3 gap-3">
            <Input placeholder="Title*" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            <Input placeholder="Course" value={form.course} onChange={(e) => setForm((f) => ({ ...f, course: e.target.value }))} />
            <Input type="date" value={form.deadline} onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))} />
            <Textarea className="md:col-span-3" placeholder="Notes" value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
            <Button className="md:col-span-3" onClick={add}><Plus className="w-4 h-4 mr-1"/>Add Project</Button>
          </div>
          <div className="space-y-3 md:col-span-4">
            {items.length === 0 && <div className="text-sm text-neutral-500">No projects yet. Add one above.</div>}
            {items.map((p) => (
              <Card key={p.id} className="rounded-xl">
                <CardContent className="py-4 grid md:grid-cols-[1fr_auto] gap-2">
                  <div>
                    <div className="font-medium text-lg flex items-center gap-2">
                      {p.title}
                      {p.done && <Badge className="bg-green-600">Done</Badge>}
                    </div>
                    <div className="text-sm text-neutral-500">{p.course || "—"} {p.deadline && `• Due ${prettyDate(p.deadline)}`}</div>
                    {p.notes && <div className="text-sm mt-2 whitespace-pre-wrap">{p.notes}</div>}
                    <div className="mt-3 flex items-center gap-3">
                      <Label className="text-xs">Progress</Label>
                      <input type="range" min={0} max={100} value={p.progress} onChange={(e) => toggle(p.id, "progress", Number(e.target.value))} />
                      <span className="text-xs w-10">{p.progress}%</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Button variant="secondary" onClick={() => toggle(p.id, "done", !p.done)}>{p.done ? "Mark Undone" : "Mark Done"}</Button>
                    <Button variant="destructive" onClick={() => del(p.id)}><Trash2 className="w-4 h-4"/></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Tasks ----------
function Tasks() {
  const [items, setItems] = useState(ls.get("tasks", []));
  const [text, setText] = useState("");
  useEffect(() => ls.set("tasks", items), [items]);

  const add = () => {
    if (!text.trim()) return;
    setItems((arr) => [{ id: id(), text, done: false, created: Date.now(), priority: "medium" }, ...arr]);
    setText("");
  };
  const toggle = (tid) => setItems((arr) => arr.map((t) => (t.id === tid ? { ...t, done: !t.done } : t)));
  const del = (tid) => setItems((arr) => arr.filter((t) => t.id !== tid));

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Tasks</CardTitle></CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input placeholder="Add a task" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} />
            <Button onClick={add}><Plus className="w-4 h-4"/></Button>
          </div>
          <div className="space-y-2">
            {items.length === 0 && <div className="text-sm text-neutral-500">No tasks yet.</div>}
            {items.map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl border bg-white dark:bg-neutral-800">
                <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
                <div className={`flex-1 ${t.done ? "line-through text-neutral-400" : ""}`}>{t.text}</div>
                <Button size="icon" variant="ghost" onClick={() => del(t.id)}><Trash2 className="w-4 h-4"/></Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Documents (meta only) ----------
function Documents() {
  const [items, setItems] = useState(ls.get("docs", []));
  const [meta, setMeta] = useState({ name: "", type: "ID", note: "", link: "" });
  useEffect(() => ls.set("docs", items), [items]);

  const add = () => {
    if (!meta.name) return toast.error("Document name required");
    setItems((arr) => [{ id: id(), ...meta, added: Date.now() }, ...arr]);
    setMeta({ name: "", type: "ID", note: "", link: "" });
  };
  const del = (did) => setItems((arr) => arr.filter((d) => d.id !== did));

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Documents (store metadata & links)</CardTitle></CardHeader>
        <CardContent className="grid md:grid-cols-4 gap-3">
          <Input placeholder="Name (e.g., Aadhar, College ID)" value={meta.name} onChange={(e) => setMeta((m) => ({ ...m, name: e.target.value }))} />
          <Input placeholder="Type (ID/Certificate/Notes)" value={meta.type} onChange={(e) => setMeta((m) => ({ ...m, type: e.target.value }))} />
          <Input placeholder="Cloud Link (Drive/Dropbox)" value={meta.link} onChange={(e) => setMeta((m) => ({ ...m, link: e.target.value }))} />
          <Button onClick={add}><Plus className="w-4 h-4 mr-1"/>Add</Button>
          <Textarea className="md:col-span-4" placeholder="Notes" value={meta.note} onChange={(e) => setMeta((m) => ({ ...m, note: e.target.value }))} />
          <div className="md:col-span-4 space-y-2">
            {items.length === 0 && <div className="text-sm text-neutral-500">No documents saved.</div>}
            {items.map((d) => (
              <div key={d.id} className="p-3 border rounded-xl bg-white dark:bg-neutral-800">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <div className="font-medium">{d.name}</div>
                  <Badge>{d.type}</Badge>
                  {d.link && <a className="text-blue-600 ml-auto" href={d.link} target="_blank" rel="noreferrer">Open</a>}
                  <Button size="icon" variant="ghost" onClick={() => del(d.id)}><Trash2 className="w-4 h-4"/></Button>
                </div>
                {d.note && <div className="text-sm mt-1">{d.note}</div>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Mail & Leave Templates ----------
function MailLeave() {
  const [form, setForm] = useState({ name: "", roll: "", reason: "", from: "", to: "", recipient: "HOD" });
  const template = `Subject: Leave Application\n\nDear ${form.recipient},\n\nI, ${form.name} (Roll No: ${form.roll}), request leave from ${form.from} to ${form.to}.\nReason: ${form.reason}.\n\nKindly grant permission.\n\nRegards,\n${form.name}`;

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Leave Mail Generator</CardTitle></CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-3">
          <Input placeholder="Your Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <Input placeholder="Roll No" value={form.roll} onChange={(e) => setForm((f) => ({ ...f, roll: e.target.value }))} />
          <Input placeholder="Recipient (HOD/Class Advisor)" value={form.recipient} onChange={(e) => setForm((f) => ({ ...f, recipient: e.target.value }))} />
          <Input type="date" value={form.from} onChange={(e) => setForm((f) => ({ ...f, from: e.target.value }))} />
          <Input type="date" value={form.to} onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))} />
          <Input placeholder="Reason" value={form.reason} onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))} />
          <Textarea className="md:col-span-3 h-48" value={template} readOnly />
          <div className="md:col-span-3 flex gap-2">
            <Button onClick={() => navigator.clipboard.writeText(template).then(() => toast.success("Copied"))}><Save className="w-4 h-4 mr-1"/>Copy Text</Button>
            <Button variant="secondary" onClick={() => toast.info("Use your email client to paste & send.")}>How to use</Button>
          </div>
        </CardContent>
      </Card>

      <QuickLinks compact />
    </div>
  );
}

// ---------- Quick Links ----------
function QuickLinks({ compact }) {
  const [links, setLinks] = useState(ls.get("links", [
    { id: id(), name: "College Portal", url: "https://example-college.edu/login" },
    { id: id(), name: "LMS / Moodle", url: "https://lms.example.edu" },
    { id: id(), name: "Email (Outlook/Gmail)", url: "https://mail.google.com" },
  ]));
  useEffect(() => ls.set("links", links), [links]);

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const add = () => {
    if (!name || !url) return toast.error("Name + URL required");
    setLinks((arr) => [{ id: id(), name, url }, ...arr]);
    setName(""); setUrl("");
  };
  const del = (lid) => setLinks((arr) => arr.filter((l) => l.id !== lid));

  return (
    <Card className="rounded-2xl">
      <CardHeader><CardTitle>Quick Links</CardTitle></CardHeader>
      <CardContent>
        {!compact && (
          <div className="flex gap-2 mb-3">
            <Input placeholder="Site name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} />
            <Button onClick={add}><Plus className="w-4 h-4"/></Button>
          </div>
        )}
        <div className="grid md:grid-cols-3 gap-2">
          {links.map((l) => (
            <a key={l.id} href={l.url} target="_blank" rel="noreferrer" className="p-3 rounded-xl border bg-white dark:bg-neutral-800 flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              <span className="font-medium">{l.name}</span>
              <span className="text-xs text-neutral-500 ml-auto break-all">{l.url}</span>
              {!compact && (
                <Button size="icon" variant="ghost" onClick={(e) => { e.preventDefault(); del(l.id); }}>
                  <Trash2 className="w-4 h-4"/>
                </Button>
              )}
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// ---------- CGPA Analyzer ----------
function CGPA() {
  const [semesters, setSemesters] = useState(ls.get("semesters", [
    { id: id(), name: "Sem 1", sgpa: 0 },
    { id: id(), name: "Sem 2", sgpa: 0 },
  ]));
  useEffect(() => ls.set("semesters", semesters), [semesters]);

  const cgpa = useMemo(() => {
    const vals = semesters.map((s) => Number(s.sgpa) || 0);
    if (vals.length === 0) return 0;
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
  }, [semesters]);

  const projNext = (target) => {
    const vals = semesters.map((s) => Number(s.sgpa) || 0);
    const n = vals.length;
    // If we want overall CGPA >= target after adding next SGPA x:
    // (sum + x) / (n + 1) >= target => x >= target*(n+1) - sum
    const need = target * (n + 1) - vals.reduce((a, b) => a + b, 0);
    return Math.max(0, Math.min(10, Number(need.toFixed(2))));
  };

  const addSem = () => setSemesters((arr) => [...arr, { id: id(), name: `Sem ${arr.length + 1}`, sgpa: 0 }]);
  const update = (sid, key, val) => setSemesters((arr) => arr.map((s) => (s.id === sid ? { ...s, [key]: val } : s)));
  const del = (sid) => setSemesters((arr) => arr.filter((s) => s.id !== sid));

  const trend = semesters.map((s, i) => ({ name: s.name || `S${i + 1}`, sgpa: Number(s.sgpa) || 0 }));

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>CGPA & SGPA</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-semibold">{cgpa}</div>
            <div className="text-sm text-neutral-500">Current CGPA</div>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            {semesters.map((s) => (
              <div key={s.id} className="p-3 rounded-xl border bg-white dark:bg-neutral-800 flex items-center gap-2">
                <Input value={s.name} onChange={(e) => update(s.id, "name", e.target.value)} />
                <Input type="number" step="0.01" min={0} max={10} value={s.sgpa} onChange={(e) => update(s.id, "sgpa", e.target.value)} />
                <Button size="icon" variant="ghost" onClick={() => del(s.id)}><Trash2 className="w-4 h-4"/></Button>
              </div>
            ))}
            <Button onClick={addSem}><Plus className="w-4 h-4 mr-1"/>Add Semester</Button>
          </div>
          <div className="grid md:grid-cols-3 gap-3 mt-4">
            {[7, 8, 9].map((t) => (
              <div key={t} className="p-3 rounded-xl border bg-white dark:bg-neutral-800">
                Needed next SGPA for CGPA ≥ <b>{t}</b>: <b>{projNext(t)}</b>
              </div>
            ))}
          </div>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RLineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Line type="monotone" dataKey="sgpa" strokeWidth={3} dot />
              </RLineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Jobs (Mock) ----------
function Jobs() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState([
    { id: id(), title: "Embedded Systems Intern", company: "TechWorks", loc: "Hyderabad", tags: ["C", "8051", "IoT"] },
    { id: id(), title: "Front-end Developer", company: "Pixel Labs", loc: "Remote", tags: ["React", "Tailwind", "UI"] },
    { id: id(), title: "Data Analyst Intern", company: "Insightify", loc: "Bengaluru", tags: ["Python", "Pandas", "SQL"] },
  ]);

  const filtered = items.filter((j) => (j.title + j.company + j.loc + j.tags.join(" ")).toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Jobs & Internships (Demo List)</CardTitle></CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input placeholder="Search skills/company/location" value={query} onChange={(e) => setQuery(e.target.value)} />
            <Button onClick={() => toast.info("Integrate APIs like LinkedIn/Internshala later")}><Search className="w-4 h-4 mr-1"/>Search</Button>
          </div>
          <div className="space-y-2">
            {filtered.map((j) => (
              <div key={j.id} className="p-3 rounded-xl border bg-white dark:bg-neutral-800">
                <div className="font-medium">{j.title}</div>
                <div className="text-sm text-neutral-500">{j.company} • {j.loc}</div>
                <div className="mt-1 flex gap-1 flex-wrap">
                  {j.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                </div>
                <div className="mt-2 flex gap-2">
                  <Button size="sm" onClick={() => toast.success("Saved")}>Save</Button>
                  <Button size="sm" variant="secondary" onClick={() => toast.info("Open original listing (connect API)")}>Open</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Chatbot (rule-based demo) ----------
function Chatbot({ setSection }) {
  const [log, setLog] = useState([{ role: "bot", text: "Hi! Ask me to open attendance, timetable, deadlines, tasks, cgpa, or jobs." }]);
  const [msg, setMsg] = useState("");

  const reply = (user) => {
    const t = user.toLowerCase();
    const routes = [
      { key: "attendance", words: ["attendance", "75%", "seventy"], go: "attendance" },
      { key: "timetable", words: ["timetable", "schedule"], go: "timetable" },
      { key: "project", words: ["project", "deadline"], go: "projects" },
      { key: "task", words: ["task", "todo"], go: "tasks" },
      { key: "mail", words: ["mail", "leave"], go: "mail" },
      { key: "cgpa", words: ["cgpa", "sgpa", "grade"], go: "cgpa" },
      { key: "job", words: ["job", "intern"], go: "jobs" },
      { key: "doc", words: ["doc", "certificate", "id"], go: "documents" },
    ];
    const hit = routes.find((r) => r.words.some((w) => t.includes(w)));
    if (hit) {
      setSection(hit.go);
      return `Opening ${hit.go}…`;
    }
    return "I can navigate: attendance, timetable, projects, tasks, mail, documents, cgpa, jobs.";
  };

  const send = () => {
    if (!msg.trim()) return;
    const user = { role: "user", text: msg };
    const bot = { role: "bot", text: reply(msg) };
    setLog((L) => [...L, user, bot]);
    setMsg("");
  };

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Assistant</CardTitle></CardHeader>
        <CardContent>
          <div className="h-72 overflow-auto p-3 rounded-xl border bg-white dark:bg-neutral-800">
            {log.map((m, i) => (
              <div key={i} className={`my-2 flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`px-3 py-2 rounded-2xl max-w-[80%] ${m.role === "user" ? "bg-blue-600 text-white" : "bg-neutral-100 dark:bg-neutral-700"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <Input placeholder="Ask me to open anything…" value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
            <Button onClick={send}>Send</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Quick Dialogs for Dashboard ----------
function DialogNewTask() {
  const [text, setText] = useState("");
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2"><ClipboardList className="w-4 h-4"/>Quick Task</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Add Task</DialogTitle></DialogHeader>
        <Input placeholder="Task" value={text} onChange={(e) => setText(e.target.value)} />
        <Button onClick={() => {
          const items = ls.get("tasks", []);
          if (!text.trim()) return;
          const upd = [{ id: id(), text, done: false, created: Date.now() }, ...items];
          ls.set("tasks", upd);
          toast.success("Task added");
          setText("");
        }}>Add</Button>
      </DialogContent>
    </Dialog>
  );
}

function DialogNewProject() {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2"><NotebookPen className="w-4 h-4"/>Quick Project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Add Project</DialogTitle></DialogHeader>
        <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        <Button onClick={() => {
          if (!title) return toast.error("Title required");
          const items = ls.get("projects", []);
          ls.set("projects", [{ id: id(), title, deadline, notes: "", progress: 0, done: false }, ...items]);
          toast.success("Project added");
          setTitle(""); setDeadline("");
        }}>Add</Button>
      </DialogContent>
    </Dialog>
  );
}

function DialogQuickAttendance() {
  const [present, setPresent] = useState(0);
  const [total, setTotal] = useState(0);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2"><Calendar className="w-4 h-4"/>Quick Attendance</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Update Attendance</DialogTitle></DialogHeader>
        <Input type="number" placeholder="Total" value={total} onChange={(e) => setTotal(Number(e.target.value))} />
        <Input type="number" placeholder="Present" value={present} onChange={(e) => setPresent(Number(e.target.value))} />
        <Button onClick={() => {
          ls.set("attendance", { total, present });
          toast.success("Attendance saved");
        }}>Save</Button>
      </DialogContent>
    </Dialog>
  );
}

function DialogQuickTimetable() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2"><Timer className="w-4 h-4"/>Quick Timetable</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Tip</DialogTitle></DialogHeader>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">Go to Timetable to edit subject/room cells. Changes auto-save to your browser.</p>
      </DialogContent>
    </Dialog>
  );
}
