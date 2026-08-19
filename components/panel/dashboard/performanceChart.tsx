"use client";

import Card from "@/components/generic/card";
import Heading from "@/components/generic/heading";
import Loading from "@/components/generic/loading";
import { dashboardPerformanceService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { PanelDashboardPerformanceType } from "../types";
import Text from "@/components/generic/text";

export default function PanelDashboardPerformanceChart({
  totalChallenges,
}: {
  totalChallenges: number;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["performace"],
    queryFn: dashboardPerformanceService,
  });

  if (isLoading || !data) return <Loading />;

  const totalActivities = data.reduce(
    (sum: number, item: PanelDashboardPerformanceType) =>
      sum + item.activityCount,
    0,
  );
  return (
    <>
      <Card className="mb-4">
        <Heading variant="h2" className="mb-4">
          Your Performance
        </Heading>

        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="performanceColor"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f3f4f6"
                className="dark:stroke-gray-800"
              />
              <XAxis
                dataKey="day"
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  borderRadius: "12px",
                  border: "none",
                  color: "#fff",
                  fontSize: "12px",
                  textAlign: "right",
                }}
                formatter={(value) => [`${value} activities`, "performance"]}
                labelFormatter={(label) => ` Day: ${label}`}
              />

              <Area
                type="monotone"
                dataKey="activityCount"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#performanceColor)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <div className="flex flex-wrap sm:-m-2 -m-1">
        <div className="sm:p-2 p-1 sm:w-1/2 w-full">
          <Card>
            <Heading variant="h4" className="mb-1">
              your Challenges
            </Heading>
            <Text size="xl" color="success">
              {totalChallenges}
            </Text>
          </Card>
        </div>
        <div className="sm:p-2 p-1 sm:w-1/2 w-full shrink-0">
          <Card>
            <Heading variant="h4" className="mb-1">
              your activities in this week
            </Heading>
            <Text size="xl" color="success">
              {totalActivities}
            </Text>
          </Card>
        </div>
      </div>
    </>
  );
}
