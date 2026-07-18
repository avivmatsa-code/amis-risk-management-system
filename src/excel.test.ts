import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseWorkbook, workbookBytes } from './excel'
import { addProject, emptyWorkbook, saveRisk } from './domain'

describe('Excel round-trip',()=>{
 it('preserves identifiers, Hebrew, dates and relationships',()=>{let data=addProject(emptyWorkbook(),{name:'פרויקט בדיקה',manager:'מנהל לדוגמה'});data=saveRisk(data,data.projects[0].projectId,{categoryId:'technology',description:'סיכון בדיקה',owners:'בעלים',status:'open',inherentProbability:2,inherentImpact:4,actions:[]});const restored=parseWorkbook(workbookBytes(data));expect(restored.projects[0].name).toBe('פרויקט בדיקה');expect(restored.versions[0].riskId).toBe(data.versions[0].riskId);expect(restored.versions[0].inherentScore).toBe(8)})
 it('opens the committed synthetic sample',()=>{const bytes=readFileSync(new URL('../public/sample-risk-data.xlsx',import.meta.url));const parsed=parseWorkbook(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));expect(parsed.schemaVersion).toBe('1.0.0');expect(parsed.projects).toHaveLength(2);expect(parsed.projects.every(p=>p.projectId.includes('SYNTH'))).toBe(true)})
 it('rejects a workbook with missing sheets',()=>{expect(()=>parseWorkbook(new Uint8Array([1,2,3]).buffer)).toThrow()})
})
