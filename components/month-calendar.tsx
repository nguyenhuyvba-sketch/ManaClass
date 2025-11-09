"use client"

import { Card } from "@/components/ui/card"
import type { ProcessedSchedule } from "@/app/page"

interface MonthCalendarProps {
  month: number
  year: number
  schedules: ProcessedSchedule[]
}

export function MonthCalendar({ month, year, schedules }: MonthCalendarProps) {
  // Get days in month
  const daysInMonth = new Date(year, month, 0).getDate()
  const firstDay = new Date(year, month - 1, 1).getDay()

  // Create calendar grid
  const calendarDays: (number | null)[] = []

  // Add empty cells for days before the first day of month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null)
  }

  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  // Get all class dates for highlighting
  const classDates = new Set<string>()
  schedules.forEach((schedule) => {
    schedule.dates.forEach((date) => {
      const [day] = date.split("/")
      classDates.add(day)
    })
  })

  const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
  const monthNames = [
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

  return (
    <Card className="overflow-hidden p-6">
      <h3 className="mb-4 text-center text-xl font-semibold text-foreground">
        {monthNames[month - 1]} {year}
      </h3>
      <div className="grid grid-cols-7 gap-2">
        {/* Day names header */}
        {dayNames.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-semibold text-muted-foreground">
            {day}
          </div>
        ))}

        {/* Calendar days */}
        {calendarDays.map((day, index) => {
          const isClassDay = day && classDates.has(day.toString().padStart(2, "0"))
          const isToday =
            day &&
            new Date().getDate() === day &&
            new Date().getMonth() === month - 1 &&
            new Date().getFullYear() === year

          return (
            <div
              key={index}
              className={`flex min-h-[3rem] items-center justify-center rounded-lg p-2 text-center ${
                !day
                  ? ""
                  : isClassDay
                    ? "bg-primary font-semibold text-primary-foreground shadow-sm"
                    : isToday
                      ? "border-2 border-primary bg-background font-medium"
                      : "bg-muted/30 hover:bg-muted/50"
              }`}
            >
              {day && <span className={isClassDay ? "text-sm" : "text-sm text-muted-foreground"}>{day}</span>}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 border-t pt-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-primary"></div>
          <span className="text-sm text-muted-foreground">Ngày có lớp học</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-primary bg-background"></div>
          <span className="text-sm text-muted-foreground">Hôm nay</span>
        </div>
      </div>
    </Card>
  )
}
