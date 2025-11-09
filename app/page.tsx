"use client"

import { useState } from "react"
import { FileUpload } from "@/components/file-upload"
import { ScheduleTable } from "@/components/schedule-table"
import { MonthSelector } from "@/components/month-selector"
import { ExportButtons } from "@/components/export-buttons"
import { MonthCalendar } from "@/components/month-calendar"
import { Calendar } from "lucide-react"

export interface ClassSchedule {
  className: string
  schedule: string
}

export interface ProcessedSchedule extends ClassSchedule {
  dates: string[]
  totalSessions: number
}

export default function Home() {
  const [schedules, setSchedules] = useState<ClassSchedule[]>([])
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear())
  const [processedSchedules, setProcessedSchedules] = useState<ProcessedSchedule[]>([])

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="rounded-xl bg-primary p-3">
              <Calendar className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground">Quản Lý Lịch Học</h1>
          </div>
          <p className="text-pretty text-lg text-muted-foreground">Nhập file Excel và xem lịch học theo tháng</p>
        </div>

        {/* Upload Section */}
        <div className="mb-8">
          <FileUpload onDataLoaded={setSchedules} />
        </div>

        {/* Month Selector */}
        {schedules.length > 0 && (
          <div className="mb-8">
            <MonthSelector
              selectedMonth={selectedMonth}
              selectedYear={selectedYear}
              onMonthChange={setSelectedMonth}
              onYearChange={setSelectedYear}
              schedules={schedules}
              onProcessedSchedules={setProcessedSchedules}
            />
          </div>
        )}

        {/* Schedule Table */}
        {processedSchedules.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-foreground">
                Lịch học tháng {selectedMonth}/{selectedYear}
              </h2>
              <ExportButtons schedules={processedSchedules} month={selectedMonth} year={selectedYear} />
            </div>

            {/* Calendar and Table Layout */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Calendar on the left */}
              <div className="lg:col-span-1">
                <MonthCalendar month={selectedMonth} year={selectedYear} schedules={processedSchedules} />
              </div>

              {/* Schedule table on the right */}
              <div className="lg:col-span-2">
                <ScheduleTable schedules={processedSchedules} />
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {schedules.length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-border bg-card p-12 text-center">
            <Calendar className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
            <h3 className="mb-2 text-xl font-semibold text-card-foreground">Chưa có dữ liệu</h3>
            <p className="text-muted-foreground">Vui lòng tải lên file Excel để bắt đầu</p>
          </div>
        )}
      </div>
    </div>
  )
}
