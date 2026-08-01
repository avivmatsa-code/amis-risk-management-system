import * as XLSX from 'xlsx'
import { normalizeWorkbook } from './domain'
import type { WorkbookData } from './types'

export interface ReportExportOptions {
 title: string
 systemName: string
 organizationName: string
 developerCredit: string
 generatedLabel: string
 generatedAt: string
 generatedValue: string
 details: Array<{label:string;value:string|number}>
 columns?: string[]
 direction: 'rtl' | 'ltr'
 fileName?: string
}

const SHEETS=['Projects','Risks','RiskVersions','ResponseActions','Categories','Settings','AuditLog','Metadata'] as const
const DATE_KEYS=new Set(['createdAt','updatedAt','archivedAt','deletedAt','targetDate','closeDate','validFrom','validTo','at'])
const clean=(value:unknown)=>typeof value==='string'?[...value].filter(char=>{const code=char.charCodeAt(0);return code===9||code===10||code===13||code>=32}).join(''):value
const iso=(value:unknown)=>{if(typeof value!=='number')return value;const d=XLSX.SSF.parse_date_code(value);return d?new Date(Date.UTC(d.y,d.m-1,d.d,d.H,d.M,Math.floor(d.S))).toISOString():value}
const jsonSheet=(rows:unknown[])=>XLSX.utils.json_to_sheet(rows.map(row=>Object.fromEntries(Object.entries(row as Record<string,unknown>).map(([key,value])=>[key,clean(value)]))))

export function toWorkbook(data:WorkbookData){
 const wb=XLSX.utils.book_new()
 const actionRows=data.versions.flatMap(v=>v.actions.map(a=>({...a,riskId:v.riskId,riskVersion:v.version})))
 const versionRows=data.versions.map(v=>Object.fromEntries(Object.entries(v).filter(([key])=>key!=='actions')))
 const rows:Record<string,unknown[]>={Projects:data.projects,Risks:data.risks,RiskVersions:versionRows,ResponseActions:actionRows,Categories:data.categories,Settings:Object.entries(data.settings).map(([key,value])=>({key,value})),AuditLog:data.audit,Metadata:[{key:'schemaVersion',value:data.schemaVersion},{key:'createdAt',value:data.createdAt},{key:'updatedAt',value:data.updatedAt}]}
 for(const name of SHEETS)XLSX.utils.book_append_sheet(wb,jsonSheet(rows[name]),name)
 return wb
}
export function workbookBytes(data:WorkbookData){return XLSX.write(toWorkbook(data),{type:'array',bookType:'xlsx',cellDates:false}) as ArrayBuffer}
const XLSX_TYPE='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
export async function saveWorkbookAs(data:WorkbookData,suggestedName='Risk-Management-Data-File.xlsx'){
 const normalized=suggestedName.toLowerCase().endsWith('.xlsx')?suggestedName:`${suggestedName}.xlsx`
 const blob=new Blob([workbookBytes(data)],{type:XLSX_TYPE})
 const picker=(window as unknown as {showSaveFilePicker?: (options:unknown)=>Promise<{name:string;createWritable:()=>Promise<{write:(value:Blob)=>Promise<void>;close:()=>Promise<void>}>}>}).showSaveFilePicker
 if(picker){const handle=await picker({suggestedName:normalized,types:[{description:'Excel workbook',accept:{[XLSX_TYPE]:['.xlsx']}}]});const writable=await handle.createWritable();await writable.write(blob);await writable.close();return handle.name}
 const chosen=window.prompt('File name',normalized);if(!chosen)return undefined
 const fileName=chosen.toLowerCase().endsWith('.xlsx')?chosen:`${chosen}.xlsx`;const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download=fileName;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return fileName
}
export function parseWorkbook(buffer:ArrayBuffer):WorkbookData{
 const wb=XLSX.read(buffer,{type:'array',cellDates:false});const missing=SHEETS.filter(s=>!wb.SheetNames.includes(s));if(missing.length)throw new Error(`Missing sheets: ${missing.join(', ')}`)
 const rows=(name:string)=>XLSX.utils.sheet_to_json<Record<string,unknown>>(wb.Sheets[name],{defval:''}).map(row=>Object.fromEntries(Object.entries(row).map(([key,value])=>[key,DATE_KEYS.has(key)?iso(value):value])))
 const metadata=Object.fromEntries(rows('Metadata').map(r=>[r.key,r.value]));if(metadata.schemaVersion!=='1.0.0')throw new Error(`Unsupported schemaVersion: ${metadata.schemaVersion||'missing'}`)
 const actions=rows('ResponseActions');const versions=rows('RiskVersions').map(v=>({...v,inherentProbability:Number(v.inherentProbability),inherentImpact:Number(v.inherentImpact),inherentScore:Number(v.inherentScore),residualProbability:v.residualProbability===''?undefined:Number(v.residualProbability),residualImpact:v.residualImpact===''?undefined:Number(v.residualImpact),residualScore:v.residualScore===''?undefined:Number(v.residualScore),version:Number(v.version),actions:actions.filter(a=>a.riskId===v.riskId&&Number(a.riskVersion)===Number(v.version)).map(row=>({...Object.fromEntries(Object.entries(row).filter(([key])=>!['riskId','riskVersion'].includes(key))),progress:Number(row.progress)}))}))
 const settings=Object.fromEntries(rows('Settings').map(r=>[String(r.key),Number(r.value)]))
 const projects=rows('Projects').map(p=>({...p,status:p.status||'active',archived:p.archived===true||String(p.archived).toLowerCase()==='true',deleted:p.deleted===true||String(p.deleted).toLowerCase()==='true'})) as WorkbookData['projects']
 const loadedCategories=rows('Categories').map(c=>({...c,active:c.active===true||String(c.active).toLowerCase()==='true',builtIn:c.builtIn===true||String(c.builtIn).toLowerCase()==='true',order:Number(c.order)})) as WorkbookData['categories']
 const documentationCategory={categoryId:'documentation-quality',he:'איכות התיעוד',en:'Documentation Quality',active:true,order:12,builtIn:true}
 const categories=loadedCategories.some(c=>c.categoryId===documentationCategory.categoryId)?loadedCategories:[...loadedCategories.map(c=>({...c,order:c.order>=12?c.order+1:c.order})),documentationCategory].sort((a,b)=>a.order-b.order)
 return normalizeWorkbook({schemaVersion:'1.0.0',createdAt:String(iso(metadata.createdAt)),updatedAt:String(iso(metadata.updatedAt)),projects,risks:rows('Risks').map(r=>({...r,currentVersion:Number(r.currentVersion)})) as WorkbookData['risks'],versions:versions as WorkbookData['versions'],categories,settings:settings as unknown as WorkbookData['settings'],audit:rows('AuditLog') as unknown as WorkbookData['audit']})
}
export async function openWorkbook(file:File){return parseWorkbook(await file.arrayBuffer())}
export function reportWorkbook(rows:Record<string,unknown>[],options:ReportExportOptions){
 const headers=options.columns??Object.keys(rows[0]??{})
 const columnCount=Math.max(2,headers.length)
 const tableRows=rows.map(row=>headers.map(header=>clean(row[header])))
 const details=options.details.map(item=>[item.label,clean(item.value)])
 const headerRow=7+details.length
 const sheet=XLSX.utils.aoa_to_sheet([
  [options.organizationName],
  [options.systemName],
  [options.title],
  [],
  [options.generatedLabel,options.generatedValue],
  ...details,
  [],
  headers,
  ...tableRows,
  [],
  [options.developerCredit],
 ])
 sheet['!merges']=[0,1,2].map(row=>({s:{r:row,c:0},e:{r:row,c:columnCount-1}}))
 sheet['!cols']=headers.map((header,index)=>({wch:Math.min(60,Math.max(header.length+2,index===2?36:14))}))
 sheet['!autofilter']={ref:`A${headerRow}:${XLSX.utils.encode_col(Math.max(0,headers.length-1))}${headerRow+rows.length}`}
 ;(sheet as XLSX.WorkSheet & {'!views'?:Array<{RTL?:boolean}>})['!views']=[{RTL:options.direction==='rtl'}]
 const wb=XLSX.utils.book_new()
 wb.Props={Title:options.title,Subject:options.systemName,Author:options.organizationName,CreatedDate:new Date(options.generatedAt)}
 XLSX.utils.book_append_sheet(wb,sheet,'Report')
 return wb
}
export function exportReport(rows:Record<string,unknown>[],options:ReportExportOptions){
 XLSX.writeFile(reportWorkbook(rows,options),options.fileName??'risk-report.xlsx')
}
