"use client"

import { useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ClassSchedule, ProcessedSchedule } from "@/app/page"
import { processSchedules } from "@/lib/schedule-processor"

interface MonthSelectorProps {
  selectedMonth: number
  selectedYear: number
  onMonthChange: (month: number) => void
  onYearChange: (year: number) => void
  schedules: ClassSchedule[]
  onProcessedSchedules: (schedules: ProcessedSchedule[]) => void
}

export function MonthSelector({
  selectedMonth,
  selectedYear,
  onMonthChange,
  onYearChange,
  schedules,
  onProcessedSchedules,
}: MonthSelectorProps) {
  const months = [
    "Tháng 1",
    "Tháng 2",
    "Tháng 3",
    "Tháng 4",
    "Tháng 5",
    "Tháng 6",
    "Tháng 7",
    "Tháng 8",
    "Tháng 9",
    "Tháng 10",
    "Tháng 11",
    "Tháng 12",
  ]

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 1 + i)

  useEffect(() => {
    const processed = processSchedules(schedules, selectedMonth, selectedYear)
    onProcessedSchedules(processed)
  }, [selectedMonth, selectedYear, schedules, onProcessedSchedules])

  return (
    <Card className="bg-card p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-card-foreground">Chọn tháng/năm</h3>
        <div className="flex flex-wrap gap-4">
          <Select value={selectedMonth.toString()} onValueChange={(v) => onMonthChange(Number(v))}>
            <SelectTrigger className="w-[150px] bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map((month, index) => (
                <SelectItem key={index + 1} value={(index + 1).toString()}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedYear.toString()} onValueChange={(v) => onYearChange(Number(v))}>
            <SelectTrigger className="w-[130px] bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  )
}
