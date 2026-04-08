"use client";
import { loginProfileData } from "@/src/hook/loginProfile";
import { useGetDashboardDataQuery } from "@/src/redux/features/AuthAPIEndPoint";
import {
  RiAddLine,
  RiArrowRightSLine,
  RiArrowUpLine,
  RiFlashlightLine,
  RiTimeLine,
} from "@remixicon/react";
import Link from "next/link";
import React from "react";

function Dashboard() {
  const [currentPage, setCurrentPage] = React.useState(1);
  const pageLimit = 5;
  const { profileData, isLoading } = loginProfileData();

  const { data: dashboardData, isLoading: isDashboardLoading } = useGetDashboardDataQuery({
    page: currentPage,
    limit: pageLimit,
  });

  const dashboardStats = dashboardData?.data;
  const recentSessions = dashboardStats?.data ?? [];
  const pagination = dashboardStats?.pagination;
  const totalPages = pagination?.totalPages ?? 1;
  const activePage = pagination?.page ?? currentPage;


  const stats = [
    {
      icon: <RiTimeLine size={20} />,
      value: isDashboardLoading ? "..." : `${dashboardStats?.totalSession ?? 0}`,
      label: "Total Sessions",
      iconColor: "text-blue-500",
    },
    {
      icon: <RiArrowUpLine size={20} />,
      value: isDashboardLoading ? "..." : `${dashboardStats?.average ?? 0}%`,
      label: "Avg Score",
      iconColor: "text-emerald-400",
    },
    // {
    //   icon: <RiFlashlightLine size={20} />,
    //   value: "7",
    //   label: "Day Streak",
    //   iconColor: "text-amber-400",
    // },
  ];

  return (
    <section className="py-8 text-white">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">
          Good afternoon, <span className="text-blue-500">{profileData?.name}.</span>
        </h1>
        <p className="mt-2 text-xl text-slate-400">
          Ready to sharpen your edge?
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-700/70 bg-slate-900/50 px-8 py-6 backdrop-blur"
          >
            <div className="flex items-center gap-5">
              <div className="rounded-xl bg-slate-800 p-3">
                <span className={item.iconColor}>{item.icon}</span>
              </div>
              <div>
                <p className="text-xl font-bold leading-none">{item.value}</p>
                <p className="mt-2 text-md text-slate-400">{item.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-blue-500/45 bg-linear-to-r from-[#0f2b55] via-[#0f223f] to-[#0d1524] p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <div className="rounded-xl bg-blue-500 p-4">
              <RiAddLine size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold">Start New Session</p>
              <p className="mt-2 text-xl text-slate-300">
                Practice a mock interview with AI
              </p>
            </div>
          </div>
          <Link
            href="/setup"
            className="rounded-full border border-slate-600/70 p-3 text-slate-300 transition hover:border-slate-400 hover:text-white"
            aria-label="Start new session"
          >
            <RiArrowRightSLine size={20} />
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold">Recent Sessions</h2>

        <div className="mt-5 space-y-4">
          {isDashboardLoading ? (
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900/50 p-5 text-slate-400">
              Loading recent sessions...
            </div>
          ) : recentSessions.length === 0 ? (
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900/50 p-5 text-slate-400">
              No sessions found yet. Start your first mock interview.
            </div>
          ) : (
            recentSessions.map((session: any) => (
              <div
                key={session._id ?? session.id}
                className="rounded-2xl border border-slate-700/80 bg-slate-900/50 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div className="rounded-xl bg-slate-800 px-4 py-3 text-xl font-bold text-blue-500">
                      {session?.difficulty?.charAt(0) ?? "-"}
                    </div>
                    <div>
                      <p className="text-xxl font-semibold">{session?.name ?? "Untitled Session"}</p>
                      <p className="mt-1 text-md text-slate-400">
                        {session?.role ?? "General"} · {session?.difficulty ?? "N/A"} ·{" "}
                        {session?.experience ?? "N/A"}
                      </p>
                    </div>
                  </div>
                  <RiArrowRightSLine size={20} className="text-slate-500" />
                </div>
              </div>
            ))
          )}

          {!isDashboardLoading && recentSessions.length > 0 && totalPages > 1 && (
            <div className="flex items-center justify-between rounded-2xl border border-slate-700/80 bg-slate-900/50 px-4 py-3">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={activePage <= 1}
                className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Prev
              </button>

              <p className="text-sm text-slate-400">
                Page {activePage} of {totalPages}
              </p>

              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={activePage >= totalPages}
                className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
