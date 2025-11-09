"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, FileSpreadsheet, X } from "lucide-react"
import * as XLSX from "xlsx"
import type { ClassSchedule } from "@/app/page"

interface FileUploadProps {
  onDataLoaded: (data: ClassSchedule[]) => void
}

export function FileUpload({ onDataLoaded }: FileUploadProps) {
  const [fileName, setFileName] = useState<string>("")
  const [isDragging, setIsDragging] = useState(false)

  const parseExcelFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target?.result
        const workbook = XLSX.read(data, { type: "binary" })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as string[][]

        const schedules: ClassSchedule[] = []
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i]
          if (row[0] && row[1]) {
            schedules.push({
              className: row[0].toString().trim(),
              schedule: row[1].toString().trim(),
            })
          }
        }

        onDataLoaded(schedules)
        setFileName(file.name)
      } catch (error) {
        console.error("Error parsing Excel file:", error)
        alert("Lỗi khi đọc file Excel. Vui lòng kiểm tra định dạng file.")
      }
    }
    reader.readAsBinaryString(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      parseExcelFile(file)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && (file.name.endsWith(".xlsx") || file.name.endsWith(".xls"))) {
      parseExcelFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const clearFile = () => {
    setFileName("")
    onDataLoaded([])
  }

  return (
    <Card className="overflow-hidden">
      <div
        className={`relative border-2 border-dashed transition-colors ${
          isDragging ? "border-primary bg-primary/5" : "border-border bg-card"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="p-8 text-center">
          {!fileName ? (
            <>
              <Upload className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">Tải lên file Excel</h3>
              <p className="mb-4 text-sm text-muted-foreground">Kéo thả file hoặc click để chọn file</p>
              <input type="file" accept=".xlsx,.xls" onChange={handleFileChange} className="hidden" id="file-upload" />
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                <label htmlFor="file-upload" className="cursor-pointer">
                  Chọn file Excel
                </label>
              </Button>
            </>
          ) : (
            <div className="flex items-center justify-center gap-4">
              <FileSpreadsheet className="h-8 w-8 text-primary" />
              <div className="flex-1 text-left">
                <p className="font-medium text-card-foreground">{fileName}</p>
                <p className="text-sm text-muted-foreground">File đã tải lên thành công</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={clearFile}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
