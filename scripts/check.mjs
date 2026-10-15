import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function walk(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => e.name === '.git' ? [] : e.isSymbolicLink() ? [path.join(dir,e.name)] : e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
const files = walk(root).sort();
const rel = f => path.relative(root,f).replaceAll('\\','/');
const content = new Map(files.filter(f=>!fs.lstatSync(f).isSymbolicLink()).map(f=>[f,fs.readFileSync(f,'utf8')]));
const results=[];
const add=(id,ok,detail)=>results.push({id,result:ok?'PASS':'FAIL',detail});
const docs=[...content].filter(([f])=>f.endsWith('.md'));
const required=['README.md','SECURITY.md','DISCLAIMER.md','docs/CASE_STUDY.md','docs/ARCHITECTURE.md','docs/THREAT_MODEL.md','docs/DECISIONS.md','docs/LIMITATIONS.md','docs/TEST_METHOD.md','docs/TIMELINE.md','docs/PROJECT_HISTORY.md','docs/ROADMAP.md','docs/QUALITY_SYSTEM.md','docs/EVIDENCE_REGISTER.md','qa/REDTEAM_REPORT.md','qa/RELEASE_CHECKLIST.md','linkedin/POST_DRAFT.md','linkedin/PROJECT_DESCRIPTION.md'];
add('structure',required.every(f=>fs.existsSync(path.join(root,f))),{missing:required.filter(f=>!fs.existsSync(path.join(root,f)))});
add('allowlist',files.every(f=>!fs.lstatSync(f).isSymbolicLink() && (/\.(md|mmd|svg|mjs|json)$/.test(f)||['.gitignore','.gitattributes'].includes(rel(f)))),{files:files.length});
const leaks=[];
const secretRules=[['private-key',/-----BEGIN [A-Z ]*PRIVATE KEY-----/],['github-token',/\bgh[pousr]_[A-Za-z0-9]{20,}\b/],['aws-access-key',/\bAKIA[A-Z0-9]{16}\b/],['jwt',/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/],['assigned-secret',/\b(?:password|api[_-]?key|access[_-]?token)\s*[:=]\s*["'][^"'\s]{8,}["']/i]];
for(const [f,s] of content) for(const [name,rule] of secretRules) if(rule.test(s)) leaks.push({file:rel(f),rule:name});
add('secret-heuristics',leaks.length===0,{findings:leaks,scope:'Heuristic patterns; no credential values logged; not a full Gitleaks scan.'});
const privacy=[];
for(const [f,s] of docs) if(/(?:\b[A-Z]:[\\/]|\/Users\/|\/home\/|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b(?:IMEI|serial number|Seriennummer)\s*[:=]\s*\w{6,})/i.test(s)) privacy.push(rel(f));
add('private-literals',privacy.length===0,{findings:privacy,scope:'No semantic completeness guarantee.'});
const broken=[];
const external=new Set();
for(const [f,s] of docs) for(const m of s.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
  const href=m[1].split(/\s+"/)[0];
  if(/^https:\/\//.test(href)){external.add(href);continue;}
  if(/^[a-z]+:/i.test(href)){broken.push({file:rel(f),href,reason:'unsupported scheme'});continue;}
  const target=decodeURIComponent(href.split('#')[0]);
  if(target && (!path.resolve(path.dirname(f),target).startsWith(root+path.sep)||!fs.existsSync(path.resolve(path.dirname(f),target)))) broken.push({file:rel(f),href,reason:'missing or outside repo'});
}
add('local-links',broken.length===0,{broken,externalUrls:[...external].sort(),scope:'Local files only; anchors and external HTTP status are not checked.'});
const lint=[];
for(const [f,s] of docs){if(s.includes('\ufffd'))lint.push(rel(f)+': replacement character');if((s.match(/^```/gm)||[]).length%2)lint.push(rel(f)+': unbalanced code fence');if(!/^# /m.test(s))lint.push(rel(f)+': no heading');const lines=s.split(/\r?\n/);for(let i=1;i<lines.length;i++)if(/^- /.test(lines[i])&&lines[i-1].trim()&&!/^[-*] |^\s+/.test(lines[i-1]))lint.push(rel(f)+': no blank line before list at '+(i+1));}
add('markdown-basic',lint.length===0,{findings:lint,scope:'Basic structural lint, not markdownlint.'});
const svgIssues=[];
for(const [f,s] of content) if(f.endsWith('.svg')) if(!s.includes('<title')||!s.includes('<desc')||!s.includes('viewBox=')||/<(?:script|image|foreignObject|metadata)\b|\bon\w+\s*=|(?:href|xlink:href)\s*=/i.test(s))svgIssues.push(rel(f));
add('svg-static-safety',svgIssues.length===0,{findings:svgIssues,scope:'Generated SVG text, no EXIF-bearing raster files.'});
const statuses=['VERIFIED','OWNER_CONFIRMED','PARTIAL','PLANNED','OPEN'];
const evidence=content.get(path.join(root,'docs/EVIDENCE_REGISTER.md'))||'';
add('status-definitions',statuses.every(s=>evidence.includes('**'+s+':')),{});
const definedIds=new Set([...evidence.matchAll(/^\| (PUB-\d{2}) \|/gm)].map(m=>m[1]));
const invalidRefs=[];
for(const [f,s] of docs) for(const match of s.matchAll(/\b(?:PUB-\d{2}|E\d{3})\b/g)) if(!definedIds.has(match[0])) invalidRefs.push({file:rel(f),id:match[0]});
add('evidence-references',invalidRefs.length===0,{invalidRefs});
const report=content.get(path.join(root,'qa/REDTEAM_REPORT.md'))||'';
const ids=[...report.matchAll(/^\|\s*(T\d{2})\s*\|/gm)].map(m=>m[1]);
add('redteam-count',ids.length===50&&new Set(ids).size===50&&Array.from({length:50},(_,i)=>'T'+String(i+1).padStart(2,'0')).every(id=>ids.includes(id)),{count:ids.length,unique:new Set(ids).size});
const git=spawnSync('git',['diff','--check'],{cwd:root,encoding:'utf8'});
const staged=spawnSync('git',['diff','--cached','--check'],{cwd:root,encoding:'utf8'});
add('git-diff-check',git.status===0&&staged.status===0,{unstaged:git.stdout||git.stderr,staged:staged.stdout||staged.stderr});
const summary={schema:1,scope:'Local portfolio files; not a device security test',results,total:results.length,passed:results.filter(r=>r.result==='PASS').length,failed:results.filter(r=>r.result==='FAIL').length};
console.log(JSON.stringify(summary,null,2));
process.exitCode=summary.failed?1:0;
