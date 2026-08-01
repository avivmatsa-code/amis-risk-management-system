import { readFileSync } from 'node:fs'
import * as XLSX from 'xlsx'
import { describe, expect, it } from 'vitest'
import { parseWorkbook, reportWorkbook, workbookBytes } from './excel'
import { addProject, deleteProject, emptyWorkbook, restoreDeletedProject, saveRisk } from './domain'

describe('Excel round-trip',()=>{
 it('preserves identifiers, Hebrew, dates and relationships',()=>{let data=addProject(emptyWorkbook(),{name:'פרויקט בדיקה',manager:'מנהל לדוגמה'});data=saveRisk(data,data.projects[0].projectId,{categoryId:'technology',description:'סיכון בדיקה',owners:'בעלים',status:'open',inherentProbability:2,inherentImpact:4,actions:[]});const restored=parseWorkbook(workbookBytes(data));expect(restored.projects[0].name).toBe('פרויקט בדיקה');expect(restored.versions[0].riskId).toBe(data.versions[0].riskId);expect(restored.versions[0].inherentScore).toBe(8)})
 it('opens the committed synthetic sample',()=>{const bytes=readFileSync(new URL('../public/sample-risk-data.xlsx',import.meta.url));const parsed=parseWorkbook(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));expect(parsed.schemaVersion).toBe('1.0.0');expect(parsed.projects).toHaveLength(2);expect(parsed.projects.every(p=>p.projectId.includes('SYNTH'))).toBe(true)})
 it('preserves logical deletion metadata and can restore previous risk status',()=>{let data=addProject(emptyWorkbook(),{name:'P',manager:'M',status:'waiting'});data=saveRisk(data,data.projects[0].projectId,{categoryId:'documentation-quality',description:'Documentation risk',owners:'Owner',status:'open',inherentProbability:2,inherentImpact:3,actions:[]});data=deleteProject(data,data.projects[0].projectId);let restored=parseWorkbook(workbookBytes(data));expect(restored.projects[0]).toMatchObject({status:'waiting',deleted:true});expect(restored.categories.some(c=>c.categoryId==='documentation-quality')).toBe(true);restored=restoreDeletedProject(restored,restored.projects[0].projectId);expect(restored.versions.at(-1)?.status).toBe('open')})
 it('rejects a workbook with missing sheets',()=>{expect(()=>parseWorkbook(new Uint8Array([1,2,3]).buffer)).toThrow()})
 it('creates an AMIS report workbook with identity, metadata and RTL direction',()=>{
  const wb=reportWorkbook([{סיכון:'RSK-0001',פרויקט:'פרויקט בדיקה'}],{
   title:'רשימת סיכונים עדכנית',
   systemName:'מערכת ניהול סיכונים',
   organizationName:'אביב מצא – מערכות מידע חכמות',
   developerCredit:'תוכנן ופותח על ידי אביב מצא',
   generatedLabel:'מועד הפקה',
   generatedAt:'2026-08-01T08:00:00.000Z',
   generatedValue:'1 באוגוסט 2026, 11:00',
   details:[{label:'סיכונים בדוח',value:1}],
   columns:['סיכון','פרויקט'],
   direction:'rtl',
  })
  const sheet=wb.Sheets.Report as XLSX.WorkSheet & {'!views'?:Array<{RTL?:boolean}>}
  expect(sheet.A1.v).toBe('אביב מצא – מערכות מידע חכמות')
  expect(sheet.A2.v).toBe('מערכת ניהול סיכונים')
  expect(sheet.A3.v).toBe('רשימת סיכונים עדכנית')
  expect(sheet['!views']).toEqual([{RTL:true}])
  expect(sheet['!autofilter']?.ref).toBe('A8:B9')
  expect(wb.Props?.Author).toBe('אביב מצא – מערכות מידע חכמות')
 })
})
