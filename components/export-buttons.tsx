"use client"

import { Button } from "@/components/ui/button"
import { Download, FileSpreadsheet } from "lucide-react"
import * as XLSX from "xlsx"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import type { ProcessedSchedule } from "@/app/page"

interface ExportButtonsProps {
  schedules: ProcessedSchedule[]
  month: number
  year: number
}

export function ExportButtons({ schedules, month, year }: ExportButtonsProps) {
  const exportToExcel = () => {
    const data = schedules.map((s) => ({
      "Tên lớp": s.className,
      "Lịch học": s.schedule,
      "Ngày học trong tháng": s.dates.join(", "),
      "Tổng số buổi": s.totalSessions,
    }))

    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Lịch học")

    // Set column widths
    const colWidths = [{ wch: 25 }, { wch: 40 }, { wch: 50 }, { wch: 15 }]
    ws["!cols"] = colWidths

    XLSX.writeFile(wb, `Lich_hoc_${month}_${year}.xlsx`)
  }

  const exportToPDF = () => {
    const doc = new jsPDF()

    // Add title
    doc.setFontSize(18)
    doc.text(`Lịch học tháng ${month}/${year}`, 14, 20)

    // Prepare table data
    const tableData = schedules.map((s) => [s.className, s.schedule, s.dates.join(", "), s.totalSessions.toString()])

    autoTable(doc, {
      head: [["Tên lớp", "Lịch học", "Ngày học trong tháng", "Tổng số buổi"]],
      body: tableData,
      startY: 30,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [66, 133, 244] },
    })

    doc.save(`Lich_hoc_${month}_${year}.pdf`)
  }

  return (
    <div className="flex gap-3">
      <Button onClick={exportToExcel} className="bg-accent text-accent-foreground hover:bg-accent/90">
        <FileSpreadsheet className="mr-2 h-4 w-4" />
        Xuất Excel
      </Button>
      <Button onClick={exportToPDF} className="bg-primary text-primary-foreground hover:bg-primary/90">
        <Download className="mr-2 h-4 w-4" />
        Xuất PDF
      </Button>
    </div>
  )
}
