import { rankingScore } from './domain'
import { statusNames } from './i18n'
import type { Lang, RiskVersion, WorkbookData } from './types'

export type ReportMode = 'current' | 'snapshot' | 'activity'

export const reportIdentity = {
  he: {
    systemName: 'מערכת ניהול סיכונים',
    organizationName: 'אביב מצא – מערכות מידע חכמות',
    developerCredit: 'תוכנן ופותח על ידי אביב מצא',
  },
  en: {
    systemName: 'Risk Management System',
    organizationName: 'Aviv Matsa – Smart Information Systems',
    developerCredit: 'Designed and developed by Aviv Matsa',
  },
} satisfies Record<Lang, Record<string, string>>

export const reportCopy = {
  he: {
    reportType: 'סוג דוח',
    current: 'רשימת סיכונים עדכנית',
    snapshot: 'תמונת מצב לתאריך',
    activity: 'פעילות בתקופה',
    generated: 'מועד הפקה',
    cutOff: 'תאריך חיתוך',
    fromDate: 'מתאריך',
    projects: 'פרויקטים בדוח',
    risks: 'סיכונים בדוח',
    thresholds: 'ספי רמזור',
    riskId: 'מספר סיכון',
    project: 'פרויקט',
    description: 'תיאור הסיכון',
    status: 'סטטוס',
    inherent: 'ציון מובנה',
    residual: 'ציון שיורי',
    ranking: 'ציון לדירוג',
  },
  en: {
    reportType: 'Report type',
    current: 'Current risk list',
    snapshot: 'Snapshot at date',
    activity: 'Activity during period',
    generated: 'Generated',
    cutOff: 'Cut-off date',
    fromDate: 'From date',
    projects: 'Projects in report',
    risks: 'Risks in report',
    thresholds: 'Traffic-light thresholds',
    riskId: 'Risk ID',
    project: 'Project',
    description: 'Risk description',
    status: 'Status',
    inherent: 'Inherent score',
    residual: 'Residual score',
    ranking: 'Ranking score',
  },
} satisfies Record<Lang, Record<string, string>>

export function reportTitle(mode: ReportMode, lang: Lang) {
  return reportCopy[lang][mode]
}

export function riskReportColumns(lang: Lang) {
  const labels = reportCopy[lang]
  return [labels.riskId, labels.project, labels.description, labels.status, labels.inherent, labels.residual, labels.ranking]
}

export function riskReportRows(risks: RiskVersion[], data: WorkbookData, lang: Lang) {
  const labels = reportCopy[lang]
  return risks.map(risk => ({
    [labels.riskId]: risk.displayId,
    [labels.project]: data.projects.find(project => project.projectId === risk.projectId)?.name ?? '',
    [labels.description]: risk.description,
    [labels.status]: statusNames[lang][risk.status],
    [labels.inherent]: risk.inherentScore,
    [labels.residual]: risk.residualScore ?? '',
    [labels.ranking]: rankingScore(risk),
  }))
}
