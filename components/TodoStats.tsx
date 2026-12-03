
"use client";

import {
  ClipboardList,
  CircleCheck,
  Clock,
  CalendarX,
  ChartNoAxesCombined,
} from "lucide-react";

import { useTodoStats } from "@/hooks/useTodos";

type Props = {
  userId: number;
};

export default function TodoStats({ userId }: Props) {
  const { data, isLoading, isError, error } =
    useTodoStats(userId);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-2xl bg-gray-100"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-red-500">
        {error.message}
      </p>
    );
  }

  if (!data) return null;

  const percentage = data.total
    ? Math.round((data.completed / data.total) * 100)
    : 0;

  const stats = [
    {
      label: "Total Tasks",
      value: data.total,
      icon: ClipboardList,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      label: "Completed",
      value: data.completed,
      icon: CircleCheck,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      label: "Pending",
      value: data.active,
      icon: Clock,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      label: "Overdue",
      value: data.overdue,
      icon: CalendarX,
      color: "text-red-600",
      background: "bg-red-50",
    },
  ];

  const priorities = [
    {
      label: "Low",
      value: data.byPriority.low,
      color: "bg-green-500",
    },
    {
      label: "Medium",
      value: data.byPriority.medium,
      color: "bg-amber-500",
    },
    {
      label: "High",
      value: data.byPriority.high,
      color: "bg-red-500",
    },
  ];

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-2">
        <ChartNoAxesCombined
          size={22}
          className="text-gray-500"
        />

        <h2 className="text-xl font-semibold">
          Task Overview
        </h2>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-gray-500">
                  {item.label}
                </span>

                <div
                  className={`rounded-xl p-2.5 ${item.background} ${item.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <p
                className={`mt-4 text-3xl font-bold ${item.color}`}
              >
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Completion Progress */}
        <div className="space-y-4 rounded-2xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">
              Completion Progress
            </h3>

            <span className="font-bold text-green-600">
              {percentage}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-sm text-gray-500">
            {data.completed} of {data.total} tasks completed
          </p>
        </div>

        {/* Priority Statistics */}
        <div className="space-y-4 rounded-2xl border bg-white p-5 shadow-sm">
          <h3 className="font-semibold">
            Tasks by priority
          </h3>

          {priorities.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3"
            >
              <span className="w-16 text-sm text-gray-500">
                {item.label}
              </span>

              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                  style={{
                    width: `${
                      data.total
                        ? (item.value / data.total) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              <span className="w-6 text-right text-sm font-medium">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
