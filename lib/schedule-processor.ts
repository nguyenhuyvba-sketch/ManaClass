import type { ClassSchedule, ProcessedSchedule } from "@/app/page"

export function processSchedules(schedules: ClassSchedule[], month: number, year: number): ProcessedSchedule[] {
  return schedules.map((schedule) => {
    const dates = parseScheduleDates(schedule.schedule, month, year)
    return {
      ...schedule,
      dates: dates.map((d) => formatDate(d)),
      totalSessions: dates.length,
    }
  })
}

function parseScheduleDates(scheduleText: string, month: number, year: number): Date[] {
  const dates: Date[] = []

  // Normalize the text: remove extra spaces, convert to lowercase
  const scheduleTextLower = scheduleText.toLowerCase().replace(/\s+/g, " ").trim()

  // Map Vietnamese day names to numbers (0 = Sunday, 1 = Monday, etc.)
  const dayMap: { [key: string]: number } = {
    "chủ nhật": 0,
    "chúa nhật": 0,
    cn: 0,
    "thứ hai": 1,
    "thứ 2": 1,
    t2: 1,
    "thứ ba": 2,
    "thứ 3": 2,
    t3: 2,
    "thứ tư": 3,
    "thứ 4": 3,
    t4: 3,
    "thứ năm": 4,
    "thứ 5": 4,
    t5: 4,
    "thứ sáu": 5,
    "thứ 6": 5,
    t6: 5,
    "thứ bảy": 6,
    "thứ bẩy": 6, // common typo
    "thứ 7": 6,
    t7: 6,
    "thứ bay": 6, // another variant
  }

  const daysOfWeek: number[] = []

  // Try to match day patterns
  for (const [dayName, dayNumber] of Object.entries(dayMap)) {
    if (scheduleTextLower.includes(dayName)) {
      if (!daysOfWeek.includes(dayNumber)) {
        daysOfWeek.push(dayNumber)
      }
    }
  }

  console.log("[v0] Schedule text:", scheduleText)
  console.log("[v0] Parsed days of week:", daysOfWeek)

  // Get all dates in the month that match the days of week
  const daysInMonth = new Date(year, month, 0).getDate()

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day)
    const dayOfWeek = date.getDay()

    if (daysOfWeek.includes(dayOfWeek)) {
      dates.push(date)
    }
  }

  return dates
}

function formatDate(date: Date): string {
  const day = date.getDate().toString().padStart(2, "0")
  const month = (date.getMonth() + 1).toString().padStart(2, "0")
  return `${day}/${month}`
}
