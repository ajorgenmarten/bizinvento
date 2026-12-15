import { Injectable } from 'electron-injector'
import GetReportDto from '../dtos/sales/get-report.dto'
import type { GetReportOptions } from '../repositories/reports'
import type { ReportData } from '../types/reports'
import ReportsRepository from '../repositories/reports'

@Injectable()
export default class ReportsService {
  constructor(private readonly ReportsRepository: ReportsRepository) {}

  getReport(data: GetReportDto): ReportData {
    const options: GetReportOptions = {
      report: data.report,
      from: data.from,
      to: data.to
    }
    return this.ReportsRepository.getReport(options)
  }
}
