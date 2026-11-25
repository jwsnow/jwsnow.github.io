const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const app=fs.readFileSync(__dirname+'/../app.js','utf8');
function extract(start,next) {
  const a=app.indexOf(start);assert(a>=0,'missing '+start);
  const b=app.indexOf(next,a+start.length);assert(b>a,'missing '+next);
  return app.slice(a,b);
}
const block=[
  extract('async function loadArchiveExportSources(', '// The iPad\'s old whole-Library'),
  extract('async function drawPageAnnotationsPdf(', 'function activeIndex()'),
  extract('function unchangedSingleSourcePdfBytes(', 'function stripNonUriPdfLinkAnnotations('),
  extract('async function buildPdfBytes(', 'async function normalizePdfBytesToLetter('),
].join('\n');
const entries=new Map([
  ['a', {id:'a',type:'pdf',name:'A.pdf',data:Uint8Array.from([1,11])}],
  ['b', {id:'b',type:'pdf',name:'B.pdf',data:Uint8Array.from([1,22])}],
  ['img', {id:'img',type:'image',name:'image.png',mimeType:'image/png',data:Uint8Array.from([137,80,78,71])}],
]);
let workerLoads=0, created=0, loaded=0, embedding=0;
const fpage=()=>({
  getRotation:()=>({angle:0}),
  setRotation:()=>{},
  drawImage:()=>{},
});
const engine={
  PDFDocument:{
    create: async()=>{ created++;return {
      copyPages:async(src,indices)=>indices.map(fpage),
      addPage:()=>fpage(),
      save:async()=>Uint8Array.from([101,102,103]),
    }},
    load:async(bytes)=>{loaded++;return {getPageCount:()=>bytes[0]};},
  },
  degrees:v=>v,rgb:()=>{},
};
const context={
  Blob, URL, TextEncoder, setTimeout, Uint8Array, ArrayBuffer, Map, Set, Promise, Date, localStorage:{getItem:()=>null,setItem:()=>{}},
  libraryGet:async (store,id)=>{assert.equal(store,'sources');return entries.get(id)},
  pagesReferencedSourceIds: pages=>new Set(pages.flatMap(p=>[p.sourceId,...(p.annotations||[]).map(a=>a.sourceId)].filter(Boolean))),
  sourceRecordPayload:async rec=>rec.data,
  state:{sources:new Map()},
  hasPageCanvasOverride:()=>false,hasPageEdgeAdjustments:()=>false,
  hasPageAnnotations:p=>(p.annotations||[]).length>0,
  pageHasGraphPaperBackground:()=>false,
  loadPdfExportEngine:async()=>engine,
  stripNonUriPdfLinkAnnotations:()=>{},
  pageCanvasBaseDimensions:()=>({width:612,height:792}),
  pageCoreCanvasBaseDimensions:()=>({width:612,height:792}),
  pageEdgeAdjustments:()=>({left:0,bottom:0}),
  pageGraphPaperSettings:()=>false,
  drawGraphPaperPdfInRect:()=>{},
  isImageAnnotation:a=>a.kind==='image',
  imageAnnotationRawPdfPlacement:()=>({x:0,y:0,width:50,height:50,rotation:0}),
  embedImageForExport:async (_out,source)=>{assert.equal(source.type,'image');embedding++;return {};},
  drawGraphObjectsPdf:()=>{},
  clamp:(n,l,h)=>Math.max(l,Math.min(h,n)),
  annotationPointToRawPdf:()=>({x:0,y:0}),
  releaseFileOperationPdfSources:()=>{throw Error('Should not release viewer-owned sources')},
  ensureLibrarySourceLoaded:()=>{workerLoads++;throw Error('Viewer worker must not be loaded')},
};
vm.createContext(context);
vm.runInContext(block,context);
const pdf=(sourceId)=>({kind:'pdf',sourceId,sourcePage:1,annotations:[]});
(async()=>{
  // First failure's shape: multiple PDFs in one archive entry, with no live PDF.js sources.
  let sources=await context.loadArchiveExportSources([pdf('a'),pdf('b')]);
  assert.equal(sources.size,2);
  assert.equal(context.state.sources.size,0);
  const mixed=await context.buildPdfBytes([pdf('a'),pdf('b')],{sourceLookup:sources});
  assert.deepEqual([...mixed],[101,102,103]);
  context.releaseArchiveExportSources(sources);
  assert.equal(sources.size,0);
  // Unmodified single-source PDF remains byte-for-byte unchanged after checking page count.
  sources=await context.loadArchiveExportSources([pdf('a')]);
  let single=await context.buildPdfBytes([pdf('a')],{sourceLookup:sources});
  assert.deepEqual([...single],[1,11]);
  context.releaseArchiveExportSources(sources);
  // An annotation image must use the archive-local source rather than opening the viewer.
  const annotated={...pdf('a'),annotations:[{kind:'image',sourceId:'img',opacity:1}]};
  sources=await context.loadArchiveExportSources([annotated]);
  const imgSource=sources.get('img');assert(imgSource?.url);
  await context.buildPdfBytes([annotated],{sourceLookup:sources});
  assert.equal(embedding,1);
  context.releaseArchiveExportSources(sources);
  assert.equal(workerLoads,0);
  assert.equal(context.state.sources.size,0);
  assert(created>=2 && loaded>=3);
  await assert.rejects(context.loadArchiveExportSources([pdf('missing')]),/missing from the local Library/);
  console.log('Archive export synthetic tests PASS: two PDFs, untouched passthrough, inserted image, missing source; no viewer workers.');
})().catch(e=>{console.error(e);process.exitCode=1});
