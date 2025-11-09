"use client"

import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ProcessedSchedule } from "@/app/page"
import { Badge } from "@/components/ui/badge"

interface ScheduleTableProps {
  schedules: ProcessedSchedule[]
}

export function ScheduleTable({ schedules }: ScheduleTableProps) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary/10">
              <TableHead className="font-semibold text-foreground">Tên lớp</TableHead>
              <TableHead className="font-semibold text-foreground">Lịch học</TableHead>
              <TableHead className="font-semibold text-foreground">Ngày học trong tháng</TableHead>
              <TableHead className="text-center font-semibold text-foreground">Tổng số buổi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schedules.map((schedule, index) => (
              <TableRow key={index} className="hover:bg-muted/50">
                <TableCell className="font-medium text-card-foreground">{schedule.className}</TableCell>
                <TableCell className="text-muted-foreground">{schedule.schedule}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {schedule.dates.map((date, i) => (
                      <Badge key={i} variant="secondary" className="bg-secondary text-secondary-foreground">
                        {date}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Badge className="bg-primary text-primary-foreground">{schedule.totalSessions} buổi</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
