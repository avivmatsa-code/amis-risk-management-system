export type Lang = 'he' | 'en'
export type Theme = 'azure' | 'turquoise' | 'emerald' | 'violet' | 'raspberry' | 'sunset' | 'gray'
export type RiskStatus = 'draft' | 'open' | 'treatment' | 'monitoring' | 'materialized' | 'closed' | 'irrelevant' | 'cancelled'
export type ActionStatus = 'notStarted' | 'inProgress' | 'completed' | 'cancelled'
export type ProjectStatus = 'waiting' | 'active' | 'onHold' | 'completed'

export interface Project { projectId: string; name: string; manager: string; supplier?: string; status: ProjectStatus; createdAt: string; updatedAt: string; archived: boolean; archivedAt?: string; deleted: boolean; deletedAt?: string }
export interface ResponseAction { actionId: string; description: string; owner: string; dueDate?: string; status: ActionStatus; progress: number; note?: string }
export interface RiskData { categoryId: string; otherCategory?: string; description: string; owners: string; status: RiskStatus; inherentProbability: number; inherentImpact: number; residualProbability?: number; residualImpact?: number; targetDate?: string; closeReason?: string; closeDate?: string; notes?: string; changeReason?: string; closedByProjectDeletion?: boolean; statusBeforeProjectDeletion?: RiskStatus; actions: ResponseAction[] }
export interface RiskVersion extends RiskData { projectId: string; riskId: string; displayId: string; version: number; inherentScore: number; residualScore?: number; createdAt: string; validFrom: string; validTo?: string }
export interface RiskIdentity { riskId: string; displayId: string; projectId: string; currentVersion: number }
export interface Category { categoryId: string; he: string; en: string; active: boolean; order: number; builtIn: boolean }
export interface Settings { greenMax: number; yellowMax: number; topRisks: number; pageSize: number }
export interface AuditEvent { eventId: string; at: string; type: string; projectId?: string; riskId?: string; details: string }
export interface WorkbookData { schemaVersion: '1.0.0'; createdAt: string; updatedAt: string; projects: Project[]; risks: RiskIdentity[]; versions: RiskVersion[]; categories: Category[]; settings: Settings; audit: AuditEvent[] }
