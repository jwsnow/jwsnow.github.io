const fs = require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=fs.readFileSync(__dirname+'/../app.js','utf8');
const start=app.indexOf('async function exportWholeLibraryAsPdfsStaged()');
const end=app.indexOf('async function exportWholeLibraryAsPdfs()',start);
assert(start>=0&&end>start);
const chunk='let wholeLibraryPdfArchiveInProgress=false;\n'+app.slice(start,end);
(async()=>{
 const events=[], statuses=[],ui={textContent:''};
 const context={state:{libraryInitializing:true,libraryReady:true,startupRestoreInProgress:true,startupRestoreCompleted:false,libraryStartupAttempt:1},els:{libraryBackupProgress:ui},addInkDiagnostic:(n,_,x)=>events.push([n,x]),setStatus:x=>statuses.push(x)};
 vm.createContext(context);vm.runInContext(chunk,context);
 await context.exportWholeLibraryAsPdfsStaged();
 assert.equal(events[0][0],'library-pdf-archive-blocked-during-startup');
 assert.match(ui.textContent,/still loading/);
 assert.match(statuses[0],/not started/);
 console.log('Startup PDF archive guard test PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
