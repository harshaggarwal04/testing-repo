
"use client";

import { useState } from "react";

const projects = [
  { name: "Website Redesign", category: "Design", progress: 85, status: "In Progress" },
  { name: "Mobile Application", category: "Development", progress: 60, status: "In Progress" },
  { name: "Marketing Campaign", category: "Marketing", progress: 100, status: "Completed" },
  { name: "Dashboard UI", category: "Design", progress: 35, status: "In Progress" },
];

const activity = [
  { name: "Alex Morgan", action: "completed a task", time: "2 min ago", color: "bg-blue-500" },
  { name: "Sarah Chen", action: "created a project", time: "1 hour ago", color: "bg-purple-500" },
  { name: "James Wilson", action: "uploaded a file", time: "3 hours ago", color: "bg-orange-500" },
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("7 days");
  const [search, setSearch] = useState("");

  const navItems = ["Overview", "Projects", "Analytics", "Messages", "Settings"];

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  const chart = [35, 55, 42, 70, 50, 85, 65, 95, 72, 100, 78, 90];

  return (
    <div className="flex min-h-screen bg-[#f7f8fa] text-slate-900">

      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-6 md:flex">
        <div className="mb-12 flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 font-bold text-white">
            N
          </div>
          <span className="text-xl font-bold">Nexus</span>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <div className="space-y-2">
          {navItems.map((item, index) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                active === item
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <span>{["◫", "▦", "↗", "✉", "⚙"][index]}</span>
              {item}
              {item === "Messages" && (
                <span className="ml-auto rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">4</span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-auto rounded-2xl bg-indigo-50 p-4">
          <p className="font-semibold text-indigo-900">Upgrade plan</p>
          <p className="mt-2 text-xs leading-5 text-indigo-700">
            Get more features and unlock your team's potential.
          </p>
          <button className="mt-4 w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Explore plans
          </button>
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-amber-100 font-bold text-amber-800">
            JD
          </div>
          <div>
            <p className="text-sm font-semibold">John Doe</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="min-w-0 flex-1 p-5 md:p-10">

        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Workspace / {active}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">{active}</h1>
            <p className="mt-2 text-sm text-slate-500">
              Here's what's happening with your business today.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
              🔔
            </button>
            <button className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
              + New Project
            </button>
          </div>
        </header>

        {/* Stats */}
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Revenue", value: "$48,294", change: "+12.8%", icon: "💰" },
            { label: "Total Users", value: "12,840", change: "+8.2%", icon: "👥" },
            { label: "Active Projects", value: "24", change: "+4.5%", icon: "📁" },
            { label: "Conversion Rate", value: "6.24%", change: "+2.1%", icon: "📈" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <span>{stat.icon}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold">{stat.value}</h2>
              <p className="mt-3 text-xs font-semibold text-emerald-600">
                ↑ {stat.change} <span className="font-normal text-slate-400">vs last month</span>
              </p>
            </div>
          ))}
        </section>

        {/* Analytics */}
        <section className="mt-7 grid gap-6 xl:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Revenue Overview</h2>
                <p className="mt-1 text-sm text-slate-400">Track your revenue performance</p>
              </div>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
              >
                <option>7 days</option>
                <option>30 days</option>
                <option>90 days</option>
              </select>
            </div>

            <div className="mt-8 flex h-56 items-end gap-2 border-b border-slate-100 pb-0 sm:gap-4">
              {chart.map((height, index) => (
                <div key={index} className="group relative flex h-full flex-1 items-end">
                  <div
                    style={{ height: `${height}%` }}
                    className="w-full rounded-t-md bg-indigo-500 transition hover:bg-indigo-700"
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>Mon</span><span>Tue</span><span>Wed</span>
              <span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

          {/* Activity */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Recent Activity</h2>
            <p className="mt-1 text-sm text-slate-400">Latest team updates</p>

            <div className="mt-7 space-y-7">
              {activity.map((item) => (
                <div key={item.name} className="flex gap-3">
                  <div className={`h-9 w-9 shrink-0 rounded-full ${item.color}`} />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.action}</p>
                    <p className="mt-2 text-xs text-slate-400">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Recent Projects</h2>
              <p className="mt-1 text-sm text-slate-400">Manage your team's work</p>
            </div>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-indigo-500 sm:w-52"
            />
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[550px] text-left text-sm">
              <thead className="border-b border-slate-100 text-xs uppercase text-slate-400">
                <tr>
                  <th className="pb-4 font-medium">Project</th>
                  <th className="pb-4 font-medium">Category</th>
                  <th className="pb-4 font-medium">Progress</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.name} className="border-b border-slate-50">
                    <td className="py-5 font-semibold">{project.name}</td>
                    <td className="py-5 text-slate-500">{project.category}</td>
                    <td className="py-5">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                        project.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {project.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-400">
                      No projects found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="mt-10 text-center text-xs text-slate-400">
          © 2026 Nexus Dashboard. Built with Next.js and Tailwind CSS.
        </footer>
      </main>
    </div>
  );
}
