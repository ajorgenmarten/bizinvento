import { Controller, OnInvoke, Payload } from 'electron-injector'
import GetReportDto from '../dtos/sales/get-report.dto'
import ReportsService from '../services/reports.service'
import type { ReportData } from '../types/reports'

@Controller('reports')
export default class ReportsController {
  constructor(private readonly ReportsService: ReportsService) {}

  @OnInvoke('get')
  getReport(@Payload() payload: GetReportDto): ReportData {
    return this.ReportsService.getReport(payload)
  }
}
