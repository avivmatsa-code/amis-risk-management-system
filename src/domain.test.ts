import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS, addProject, currentVersions, deleteProject, emptyWorkbook, rankingScore, restoreDeletedProject, saveRisk, score, setProjectArchived, severity, snapshotAt, updateProject, validateSettings } from './domain'
import type { RiskData } from './types'

const base:RiskData={categoryId:'technology',description:'Risk',owners:'Owner',status:'open',inherentProbability:3,inherentImpact:3,actions:[]}
describe('risk scoring',()=>{
 it.each([[2,4,8,'green'],[3,3,9,'yellow'],[3,5,15,'yellow'],[4,4,16,'red']])('%i × %i = %i %s',(p,i,s,level)=>{expect(score(p as number,i as number)).toBe(s);expect(severity(s as number,DEFAULT_SETTINGS)).toBe(level)})
 it('rejects values outside 1–5',()=>{expect(()=>score(0,4)).toThrow('RISK_SCALE');expect(()=>score(6,1)).toThrow('RISK_SCALE')})
 it('validates thresholds',()=>{expect(()=>validateSettings({...DEFAULT_SETTINGS,greenMax:15,yellowMax:15})).toThrow();expect(()=>validateSettings(DEFAULT_SETTINGS)).not.toThrow()})
 it('uses residual for ranking and inherent as fallback',()=>{const common={...base,projectId:'p',riskId:'r',displayId:'RSK-0001',version:1,inherentScore:9,createdAt:'2026-01-01',validFrom:'2026-01-01'};expect(rankingScore({...common,residualProbability:2,residualImpact:2,residualScore:4})).toBe(4);expect(rankingScore(common)).toBe(9)})
})
describe('versioning',()=>{
 it('creates v1, ignores no-op, creates v2 and closes v1',()=>{let data=addProject(emptyWorkbook(),{name:'P',manager:'M'});const project=data.projects[0];data=saveRisk(data,project.projectId,base);expect(data.versions[0].version).toBe(1);const same=saveRisk(data,project.projectId,base,data.risks[0].riskId);expect(same).toBe(data);data={...data,versions:data.versions.map(v=>({...v,validFrom:'2026-01-01T00:00:00.000Z'}))};const before='2026-01-02T00:00:00.000Z';data=saveRisk(data,project.projectId,{...base,description:'Changed'},data.risks[0].riskId);expect(currentVersions(data)[0].version).toBe(2);expect(data.versions.find(v=>v.version===1)?.validTo).toBeTruthy();expect(snapshotAt(data,before)[0].version).toBe(1)})
 it('requires closure reason and date',()=>{const data=addProject(emptyWorkbook(),{name:'P',manager:'M'});expect(()=>saveRisk(data,data.projects[0].projectId,{...base,status:'closed'})).toThrow('CLOSE_REQUIRED')})
 it('action changes create a risk version',()=>{let data=addProject(emptyWorkbook(),{name:'P',manager:'M'});data=saveRisk(data,data.projects[0].projectId,base);data=saveRisk(data,data.projects[0].projectId,{...base,actions:[{actionId:'a',description:'Act',owner:'O',status:'inProgress',progress:50}]},data.risks[0].riskId);expect(data.risks[0].currentVersion).toBe(2)})
})
describe('project lifecycle',()=>{
 it('edits project details and status',()=>{let data=addProject(emptyWorkbook(),{name:'P',manager:'M'});const id=data.projects[0].projectId;data=updateProject(data,id,{name:'Edited',manager:'New manager',supplier:'Supplier',status:'onHold'});expect(data.projects[0]).toMatchObject({name:'Edited',manager:'New manager',supplier:'Supplier',status:'onHold'})})
 it('archives without changing risks and restores them to views',()=>{let data=addProject(emptyWorkbook(),{name:'P',manager:'M'});const id=data.projects[0].projectId;data=saveRisk(data,id,base);const version=data.risks[0].currentVersion;data=setProjectArchived(data,id,true);expect(data.projects[0].archived).toBe(true);expect(data.risks[0].currentVersion).toBe(version);data=setProjectArchived(data,id,false);expect(data.projects[0].archived).toBe(false)})
 it('logically deletes, closes active risks, and restores their previous status',()=>{let data=addProject(emptyWorkbook(),{name:'P',manager:'M'});const id=data.projects[0].projectId;data=saveRisk(data,id,base);data=deleteProject(data,id);expect(data.projects[0].deleted).toBe(true);expect(currentVersions(data)[0]).toMatchObject({status:'closed',closedByProjectDeletion:true,statusBeforeProjectDeletion:'open'});data=restoreDeletedProject(data,id);expect(data.projects[0].deleted).toBe(false);expect(currentVersions(data)[0]).toMatchObject({status:'open'});expect(currentVersions(data)[0].closedByProjectDeletion).toBeUndefined()})
 it('includes documentation quality in new workbooks',()=>{expect(emptyWorkbook().categories.some(c=>c.categoryId==='documentation-quality'&&c.he==='איכות התיעוד')).toBe(true)})
})
