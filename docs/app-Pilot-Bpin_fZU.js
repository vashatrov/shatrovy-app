import{_ as e,g as t,h as n,m as r,p as i,r as a,y as o}from"./app-core-CRFvMvt5.js";var s=o(),c=(e,t)=>{if(Object.is(e,t))return!0;if(e===null||t===null||typeof e!=`object`||typeof t!=`object`)return!1;if(Array.isArray(e)||Array.isArray(t))return Array.isArray(e)&&Array.isArray(t)&&e.length===t.length&&e.every((e,n)=>c(e,t[n]));let n=e,r=t;return Object.keys(n).length===Object.keys(r).length&&Object.keys(n).every(e=>Object.prototype.hasOwnProperty.call(r,e)&&c(n[e],r[e]))},l=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},u=e=>Array.isArray(e.tasks)?e.tasks.filter(e=>Number.isSafeInteger(l(e).id)):[],d=(e,t)=>Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;function f(e,t){let n=[];for(let r of[`views`,`fields`,`goals`,`template`,`tabOrder`,`navOptions`,`goalStepsClosed`,`dashVisible`,`dashCompact`,`dashTodayMode`,`dashStepsClosed`,`dashFinishedOpen`,`kanbanHistory`])c(e[r],t[r])||n.push({key:r,before:e[r],after:t[r]});let r=new Map(u(e).map(e=>[e.id,e]));for(let e of u(t)){let t=r.get(e.id);if(!t)n.push({task:e.id,key:`new task`,before:void 0,after:e});else for(let r of new Set([...Object.keys(t),...Object.keys(e)])){if(r===`id`||r===`today`||!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(r)||r===`constructor`||r===`prototype`)continue;let i=d(t,r),a=d(e,r);c(i,a)||n.push({task:e.id,key:r,before:i,after:a})}}return n}function p(e,t){let n=new Map(u(e).map(e=>[e.id,{...e}])),r={...e},i=[];for(let e of t){let t=e.task===void 0?void 0:n.get(e.task),a=e.task===void 0?r:t,o=e.key===`new task`?t:a&&d(a,e.key);c(o,e.after)||(!c(o,e.before)||!a&&e.key!==`new task`?i.push({...e,current:o}):e.key===`new task`&&e.task!==void 0?n.set(e.task,e.after):a&&(e.after===void 0?delete a[e.key]:a[e.key]=e.after))}return r.tasks=[...n.values()],{state:r,conflicts:i}}var m=`<!doctype html>
<html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Дела · Шатровы</title>
<style>
.history-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #8886}
.history-row .rowopen{min-height:44px;min-width:0;overflow-wrap:anywhere}
.history-card-action{margin-top:10px;justify-self:start;min-height:44px}
.tone4{background:#a56050!important}

:root{color-scheme:light;--bg:#f3f5f0;--ink:#1f2c24;--muted:#58665c;--edge:#e2e8de;--green:#2d573b;--white:#fff;--shade:#e9ebe5;--r:16px}
*{box-sizing:border-box}body{margin:0;background:#e8e9e3;color:var(--ink);font:15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}button,input,select{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #377f62;outline-offset:3px}button{border:0}.stage{min-height:100dvh;background:var(--bg);margin:auto;container-type:inline-size}.stage.phone{max-width:402px;box-shadow:0 0 35px #0e29201e}.top{border-bottom:1px solid var(--edge);background:#faf9f5}.topin,.page{max-width:1392px;margin:auto;padding:0 38px}.topin{height:60px;display:flex;align-items:center;justify-content:space-between;gap:12px}.brand{display:flex;align-items:center;gap:9px;font-weight:650}.brand i{font-style:normal;background:#dce7dc;color:#284f40;border-radius:9px;padding:4px 8px}.trail{color:var(--muted);font-weight:400}.device{background:transparent;color:var(--green);font-size:13px;font-weight:650;padding:9px 10px;border-radius:10px;border:1px solid var(--edge)}
.page{padding-top:36px;padding-bottom:38px}.eyebrow{letter-spacing:.11em;text-transform:uppercase;font-size:10px;font-weight:750;color:#507260;display:flex;gap:7px;align-items:center}.eyebrow:before{content:"";width:6px;height:6px;background:#629579;border-radius:50%}h1{font-size:52px;line-height:1;letter-spacing:-.07em;margin:10px 0 9px}.summary{margin:0;color:var(--muted);font-size:14px}.hero{display:flex;align-items:end;justify-content:space-between;gap:12px}.primary{background:var(--green);color:white;border-radius:11px;padding:10px 15px;font-weight:650;white-space:nowrap;min-height:42px}
.tools{margin:26px 0 16px;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}.views,.controls{display:flex;gap:6px;max-width:100%;align-items:center}.views{background:#e8eae4;padding:4px;border-radius:12px;overflow:auto;scrollbar-width:none}.chip{padding:7px 11px;background:transparent;border-radius:8px;white-space:nowrap;font-size:13px;font-weight:650}.chip[aria-pressed=true]{background:white;box-shadow:0 1px 3px #162b2020}.tool{padding:8px 11px;border:1px solid var(--edge);background:#faf9f6;white-space:nowrap;border-radius:10px;font-size:13px}.tool.active{background:#dce8dd;color:var(--green)}
.sectionline{color:#59645b;font-size:12px;margin:0 0 10px;display:flex;justify-content:space-between;gap:8px}.mobilehint{display:none}.board{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(232px,1fr);gap:12px;overflow:auto;scroll-snap-type:x proximity;padding:1px 1px 10px;overscroll-behavior-x:contain}.lane{background:#eaece6;border-radius:var(--r);padding:10px;min-height:268px;scroll-snap-align:start}.lanehead{display:flex;align-items:center;gap:7px;margin:2px 2px 10px;font-weight:680;white-space:nowrap;font-size:13px}.lanehead .n{color:#626b65;font-size:12px;font-weight:500}.dot{width:8px;height:8px;border-radius:50%;background:#738076;display:inline-block;flex:none}.tone1{background:#a16b20}.tone2{background:#3679a5}.tone3{background:#3c815d}.card{width:100%;text-align:left;background:white;border:1px solid #dfe3dd;border-radius:13px;padding:12px 12px 10px;margin-bottom:8px;color:var(--ink);box-shadow:0 1px 2px #162d2010}.card:hover,.card:focus-visible{border-color:#7ba590}.title{font-weight:680;line-height:1.26;display:block}.parent{display:block;color:var(--muted);margin:0 0 5px;font-size:11px}.props{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}.pill{display:inline-flex;align-items:center;gap:5px;border-radius:6px;padding:2px 6px;font-size:11px;white-space:nowrap;background:#f0f1ec;color:#4b5750}.pill.tag{background:#e4ede3;color:#2d5a45}.pill.late{background:#f8e6e1;color:#8e3829}.laneadd{min-height:36px;background:transparent;color:#4b6556;font-size:13px;text-align:left;width:100%;border-radius:8px}.laneadd:hover{background:#dfe6dc}.tabwrap{overflow:auto;border:1px solid var(--edge);border-radius:14px;background:white}table{width:100%;border-collapse:collapse;white-space:nowrap;text-align:left}th,td{padding:11px 13px;border-bottom:1px solid #edf0ea;font-size:13px}th{color:#4b5c53;background:#f9faf7}.rowopen{padding:0;background:none;text-align:left;color:var(--green);font-weight:650}.group-row td{background:#eef1eb;font-weight:650}.empty{padding:20px;color:var(--muted)}.foot{font-size:12px;color:var(--muted);padding-top:12px}
dialog{background:#fff;color:var(--ink);border:1px solid var(--edge);border-radius:19px;width:min(460px,calc(100vw - 24px));padding:0;max-height:85dvh;box-shadow:0 22px 65px #182c2036}dialog::backdrop{background:#202d2750}dialog.phonepanel{max-width:380px;margin:auto auto 0;border-radius:19px 19px 0 0}form{padding:19px 20px 21px}.panelhead{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:12px}.panelhead h2{margin:0;font-size:23px;letter-spacing:-.04em}.close{cursor:pointer;border-radius:100%;background:#edf0ea;padding:5px 10px}.panelnote{margin:0 0 14px;color:var(--muted);font-size:13px}label.field{display:block;font-weight:630;font-size:13px;margin:12px 0}.field input:not([type=checkbox]),.field select{display:block;width:100%;padding:8px 10px;border-radius:8px;margin-top:4px;border:1px solid #ced8ce;background:#fafbf8}.check{display:flex;justify-content:space-between;gap:12px;align-items:center;min-height:39px;border-bottom:1px solid #edf0ea}.check input,input[type=checkbox]{accent-color:#286149;width:17px;height:17px}fieldset{border:1px solid var(--edge);border-radius:11px;margin:14px 0;padding:5px 11px}legend{padding:0 5px;font-size:13px;font-weight:700}.panelactions{display:flex;gap:8px;justify-content:end;margin-top:16px}.sectiontitle{font-size:14px;font-weight:700;margin:16px 0 2px}.viewtitle{font-weight:650}.toast{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);background:var(--green);color:white;padding:8px 14px;border-radius:10px;z-index:2;max-width:90vw;font-size:13px}
@container (max-width:620px){.topin,.page{padding-left:17px;padding-right:17px}.page{padding-top:23px}.topin{height:52px}.trail{display:none}h1{font-size:44px}.eyebrow{font-size:9px}.summary{font-size:12px}.primary{padding:9px 10px;font-size:13px}.tools{margin:21px 0 13px;gap:9px}.views,.controls{width:100%}.controls .tool{flex:1;padding:8px 5px;font-size:12px}.board{grid-auto-columns:min(79%,290px);margin-right:-17px;padding-right:17px}.mobilehint{display:inline}.lane{min-height:249px}.foot{padding-top:8px}}

.card-shell{border:1px solid #dfe3dd;background:#fff;border-radius:13px;margin-bottom:8px;box-shadow:0 1px 2px #162d2010;overflow:hidden}.card-shell[draggable=true]{cursor:grab}.card-shell .card{border:0;box-shadow:none;margin:0;padding-bottom:7px}.cardbar{display:flex;justify-content:space-between;align-items:center;padding:0 8px 6px}.mini{background:#edf1eb;color:var(--green);padding:4px 8px;border-radius:7px;font-size:12px;min-height:27px}.mini:disabled{opacity:.35;cursor:default}.progress{font-variant-numeric:tabular-nums}.step-list{padding:3px 8px 7px}.step-row{display:flex;gap:4px;align-items:center;min-height:34px;border-top:1px solid #edf0ea;font-size:12px}.step-row label{flex:1;display:flex;align-items:center;gap:5px;cursor:pointer}.step-row input:checked+span{text-decoration:line-through;color:var(--muted)}.goal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px}.goal-card{padding:15px;background:#fff;border:1px solid var(--edge);border-radius:var(--r)}.goal-task{display:block;width:100%;text-align:left;background:#f3f5ef;margin:5px 0;padding:7px 8px;border-radius:8px}.goal-card .summary{margin-bottom:10px}.property-row{display:flex;gap:9px;align-items:center;border-bottom:1px solid #edf0ea}.property-row .check{flex:1;border:0}.field-add{margin-top:12px}.danger{color:#8e3829}.toast{z-index:10}form fieldset .tool{margin:6px 0}
.property-icon{width:13px;height:13px;flex:none;display:inline-block;vertical-align:-2px}.goal-pill{background:#e8eaf5;color:#404b78}.goal-task .props{margin:5px 0 1px}.property-row>.property-icon{color:var(--green)} .progress{display:inline-flex;align-items:center;gap:4px}
[hidden]{display:none!important}.screens{display:flex;padding:3px;background:#e8ede6;border-radius:11px;gap:3px}.top{background:var(--bg)}body{background:#e8ede6}.views,.lane{background:#e8ede6}.card-shell,.goal-card,.day-block{border-color:var(--edge);border-radius:16px}.sectionline:has(#caption:empty):has(#hint:empty){display:none}.tool{background:#fff}.hero .primary{background:var(--ink)}.order-row{display:flex;align-items:center;gap:5px;border-bottom:1px solid var(--edge);padding:6px 0}.order-row>span{flex:1}.reorder{color:var(--green)}.card-actions{display:flex;gap:4px}.is-planned{background:#dce7dc}.field textarea{font:inherit;line-height:1.55;display:block;width:100%;min-height:86px;padding:8px 10px;margin-top:4px;border:1px solid #ced8ce;border-radius:8px;background:#fafbf8;color:var(--ink);resize:vertical;overflow-wrap:anywhere;white-space:pre-wrap;overflow:hidden}.day-intro{background:var(--ink);color:#fff;border-radius:19px;margin:20px 0 15px;padding:16px 18px;font-size:13px}.day-intro strong{font-size:clamp(23px,5cqw,38px);line-height:1.3}.day-intro p{margin:3px 0 0;color:#dce8df}.day-block{margin:12px 0;background:#fff;border:1px solid var(--edge);padding:13px 15px}.day-block h2{margin:0 0 8px;font-size:20px}.day-block h2 span{font-size:12px;color:var(--muted);font-weight:550}.today-task{padding:9px 0;border-top:1px solid var(--edge);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.dash-open{background:none;text-align:left;padding:0;min-width:0;overflow-wrap:anywhere}.dash-actions{display:flex;gap:4px;flex-wrap:wrap}.dash-actions button{background:#f3f5f0}.version,.pickrow{display:flex;align-items:flex-start;gap:8px;padding:7px 0;overflow-wrap:anywhere}.version span{white-space:pre-wrap;min-width:0}.pickrow small{display:block;color:var(--muted)}.goal-task,.card .title{overflow-wrap:anywhere}
@container (max-width:620px){.topin{gap:4px}.device{font-size:11px;padding:6px}.screens .chip{padding:6px 7px;font-size:11px}.brand{font-size:12px;gap:4px} .hero h1{font-size:clamp(32px,10cqw,44px)} .cardbar{gap:4px}.cardbar .mini{padding:4px 5px}}
.unified-plan{margin:18px 0 14px;padding:15px 16px}.plan-header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:10px}.plan-header h2{margin-bottom:2px}.plan-sub{border-top:1px solid var(--edge);margin-top:8px;padding-top:9px}.plan-sub h3,.plan-sub summary{font-size:14px;font-weight:680;line-height:1.45;margin:0 0 4px}.plan-sub summary{cursor:pointer}.plan-sub h3 span,.plan-sub summary span{color:var(--muted);font-size:12px;font-weight:550;margin-left:5px}.plan-sub .panelnote{margin:5px 0}.dash-context{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.dash-context section{background:#fff;border:1px solid var(--edge);border-radius:16px;padding:13px 15px}.dash-context h2{font-size:17px;margin:0 0 3px}.dash-context p{font-size:13px;color:var(--muted);margin:0}.legacy-demo{font-size:14px;padding-left:19px;color:var(--muted)}@container (max-width:620px){.dash-context{grid-template-columns:1fr}.unified-plan{padding:12px}.plan-header{gap:7px}.plan-header h2{font-size:19px}}
.dashboard-layout{display:grid;grid-template-columns:minmax(0,1.56fr) minmax(0,1fr);gap:16px;align-items:start;margin-top:22px}
.dashboard-main,.dashboard-side{display:grid;gap:14px;min-width:0}.dash-section{background:#fff;border:1px solid var(--edge);border-radius:20px;padding:17px 18px;min-width:0}
.dash-section h2{margin:0;font-size:19px;letter-spacing:-.035em;line-height:1.2}.dash-section .summary{margin-top:5px}
.dash-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.dash-kicker{display:block;color:#9ebba7;font-size:10px;font-weight:750;letter-spacing:.14em;text-transform:uppercase;margin-bottom:9px}
.dash-meter{background:linear-gradient(112deg,#202f27,#2c4938);color:#fff;border:0;padding:19px 21px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.dash-meter h2{font-size:clamp(23px,3cqw,31px);color:#fff}.dash-meter p{margin:5px 0 0;color:#dce6dd;font-size:14px}.dash-meter small{color:#b4c8b9;display:block;margin-top:5px}
.dash-ring{width:80px;height:80px;flex:none;border-radius:50%;background:conic-gradient(#b3e1a9 var(--percent),#ffffff24 0);display:grid;place-items:center}
.dash-ring span{display:grid;place-items:center;width:66px;height:66px;border-radius:50%;background:#2b4435;color:#fff;font-size:20px;font-weight:740;font-variant-numeric:tabular-nums}
.dash-toolbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.dash-toolbar .tool{border:1px solid var(--edge);background:#f8faf6}.dash-toolbar .primary{padding:8px 11px;background:var(--green);font-size:13px}
.dash-card-list{display:grid;gap:8px}.dash-card{border:1px solid var(--edge);border-radius:14px;background:#fff;overflow:hidden}.dash-card[open]{border-color:#cddacf}
.dash-task-head{display:flex;align-items:center;gap:8px;padding:7px 9px;min-width:0}.dash-task-title{background:none;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:9px;flex:1;min-width:0;padding:6px 4px;line-height:1.35;font-weight:650;font-size:14px}
.dash-task-title span:first-child{overflow-wrap:anywhere}.dash-chevron{flex:none;color:var(--muted);font-size:15px}.dash-card.is-done .dash-task-title span:first-child{text-decoration:line-through;color:var(--muted)}
.dash-check{display:grid;place-items:center;cursor:pointer;width:35px;height:37px;flex:none}.dash-check input{width:20px;height:20px;margin:0;accent-color:var(--green);cursor:pointer}
.dash-card-body{border-top:1px solid #ecf0ea;padding:11px 12px 12px;background:#f8faf7}.dash-properties{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 10px}.dash-properties .field,.dash-properties .check{margin:0;min-width:0}
.dash-properties input:not([type=checkbox]),.dash-properties select,.dash-properties textarea{width:100%;min-width:0;font-size:13px}.dash-properties textarea{resize:vertical;min-height:76px;max-height:34vh}.dash-properties .wide{grid-column:1/-1}
.dash-field-icon{display:inline-flex;align-items:center;gap:5px}.dash-edit-actions{display:flex;gap:7px;align-items:center;margin-top:10px;flex-wrap:wrap}
.dash-edit-actions .primary{padding:7px 10px;font-size:12px}.dash-reason{font-size:11px;padding:3px 6px;background:#ffeddc;color:#81491c;border-radius:6px;font-weight:700;white-space:nowrap}.dash-reason.due-today{background:#f2f0db;color:#645921}
.dash-card-list + .dash-finished,.dash-finished{margin-top:12px}.dash-finished summary{cursor:pointer;color:var(--muted);font-size:13px;font-weight:660;margin-bottom:8px}.dash-dim{color:var(--muted);font-size:12px;margin:5px 0 8px}
.dash-quick{font-size:12px;border-radius:8px;padding:6px 9px;background:#edf3ec;color:var(--green);font-weight:680;flex:none}.dash-quick:hover,.dash-toolbar .tool:hover{background:#e5eee4}
.dash-rail-group{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dash-metric{border-radius:12px;background:#f0f4ee;padding:10px;min-width:0}.dash-metric small{color:var(--muted);display:block}.dash-metric b{font-size:17px;white-space:nowrap}
.dash-aux-row{display:flex;gap:8px;align-items:center;border-top:1px solid #edf1eb;padding:8px 0;font-size:13px}.dash-aux-row input{accent-color:var(--green);margin:0}.dash-aux-row:first-of-type{border-top:0}.dash-aux-row:last-child{padding-bottom:0}
.dash-event-time{flex:0 0 45px;color:var(--muted);font-variant-numeric:tabular-nums}.dash-moods{display:flex;flex-wrap:wrap;gap:5px}.dash-moods button{font-size:12px}
.dash-foot{background:none;color:var(--muted);font-size:12px;padding:0 0 6px;text-align:left;text-decoration:underline;text-underline-offset:3px;justify-self:start}
.dash-picker-tabs{display:flex;gap:4px;flex-wrap:wrap;margin:0 0 11px}.dash-picker-tabs .chip{background:#eff3ed;padding:6px 8px;font-size:12px}.dash-picker-tabs .chip[aria-pressed=true]{background:#dcebdc;color:#21432c}
@container(max-width:715px){.dashboard-layout{grid-template-columns:minmax(0,1fr);margin-top:16px;gap:12px}.dashboard-main,.dashboard-side{display:contents}.dash-meter{grid-row:1}.dash-today{grid-row:2}.dash-attention{grid-row:3}.dash-calendar{grid-row:4}.dash-section{padding:14px}.dash-meter{padding:17px}.dash-ring{width:67px;height:67px}.dash-ring span{width:54px;height:54px;font-size:17px}.dash-section h2{font-size:17px}.dash-meter h2{font-size:26px}.dash-heading{flex-wrap:wrap}.dash-task-head{gap:4px;padding-left:4px}.dash-task-title{padding-left:0}.dash-reason{white-space:normal}}

.dash-inline{padding:0}.dash-properties .field{display:block}.dash-properties .field .dash-field-icon{display:inline-flex;margin-bottom:3px}.dash-properties .field :is(input,textarea,select){margin-top:0}
.dash-properties .dash-goal{grid-column:1/-1}.dash-attention .dash-task-head{flex-wrap:wrap}.dash-attention .dash-task-title{flex-basis:160px}.dash-attention .dash-task-title span:first-child{min-width:0}
.dash-moods button[aria-pressed=true]{background:#e2eee0;color:#234332;box-shadow:none}.dash-foot{margin-top:-5px}
@container(max-width:715px){.dash-attention .dash-task-head{gap:4px 8px;padding:7px 8px}.dash-attention .dash-task-title{flex:1 0 100%;text-align:left}.dash-attention .dash-quick{margin-left:auto}.dash-foot{grid-row:8}}

html.dash-theme{color-scheme:dark;--bg:#0c0c0c;--ink:#fafafa;--muted:#a3a3a3;--edge:#303030;--green:#ededed;--white:#181818;--shade:#262626}
html.dash-theme body{background:#0c0c0c;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.dash-theme .stage,.dash-theme .top{background:#0c0c0c}.dash-theme .top{border-color:#202020}
.dash-theme .brand i,.dash-theme .screens{background:#262626;color:#ddd}.dash-theme .screens .chip{color:#aaa}.dash-theme .screens .chip[aria-pressed=true]{background:#181818;color:#fff}
.dash-theme .page{max-width:566px;padding:11px clamp(16px,5cqw,38px) 25px}.dash-theme .hero{display:none}
.dash-theme :is(button,input,select,textarea):focus-visible{outline-color:#a1a1a1}
.dash-tabs{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:3px;background:#262626;border-radius:15px;margin-bottom:26px}
.dash-tabs button{min-height:44px;background:transparent;border-radius:12px;color:#fafafa;font-size:15px;font-weight:520}
.dash-tabs button[aria-pressed=true]{background:#181818;font-weight:720;box-shadow:0 1px 3px #ffffff18}
.dash-greeting{margin:0 0 19px}.dash-greeting h1{font-size:clamp(35px,10cqw,46px);margin:3px 0 0;font-weight:800;letter-spacing:-.05em;line-height:1.07}
.dash-clock{margin:0;color:#a3a3a3;font-size:11px;text-transform:uppercase;line-height:1.4}.dash-quote{margin:8px 0 0;color:#a3a3a3;font-size:14px;line-height:1.4}
.dash-theme .dashboard-layout,.dash-theme .dashboard-main,.dash-theme .dashboard-side{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:0;padding:0}
.dash-theme :is(.dash-meter,.dash-today,.dash-attention,.dash-calendar,.dash-foot){grid-row:auto}
.dash-theme .dash-section{background:#181818;border:1px solid #303030;border-radius:24px;padding:20px;box-shadow:0 1px 2px #ffffff0d;color:#fafafa}
.dash-theme .dash-section h2{font-size:21px;font-weight:700;letter-spacing:-.035em;color:inherit}.dash-theme .dash-heading{flex-wrap:nowrap;gap:6px;margin-bottom:12px}
.dash-theme .dash-meter{background:#e5e5e5;color:#181818;border:0;margin-bottom:10px;padding:20px;min-height:104px}
.dash-theme .dash-meter h2{font-size:26px}.dash-theme .dash-meter p{margin:5px 0 0;color:#181818;font-size:14px}.dash-theme .dash-meter strong{font-weight:550}
.dash-theme .dash-ring{width:64px;height:64px;background:conic-gradient(#ff9900 var(--percent),#aaa 0)}.dash-theme .dash-ring span{width:54px;height:54px;background:#e5e5e5;color:#181818;font-size:16px}
.dash-theme .pill{background:#262626;color:#fafafa;font-size:12px}.dash-theme .dash-toolbar{margin-left:auto;justify-content:flex-end;flex-wrap:nowrap;gap:5px}.dash-theme .dash-toolbar .tool{width:32px;height:34px;background:transparent;color:#ddd;border:0;padding:3px;font-size:19px}
.dash-theme .dash-toolbar .primary{border-radius:50%;width:44px;height:44px;min-height:44px;padding:0;background:#e5e5e5;color:#181818;display:grid;place-items:center}
.dash-theme .dash-toolbar .primary .nav-glyph{display:block;width:24px;height:24px}
[data-theme=light] .dash-theme .dash-toolbar .primary,[data-theme=light].dash-theme .dash-toolbar .primary{background:#262322;color:#fff}
.dash-theme .dash-card{background:#262626;border:0;border-radius:16px}.dash-theme .dash-card-list{gap:7px}.dash-theme .dash-task-head{padding:7px 12px 7px 6px;min-height:58px}.dash-theme .dash-task-title{font-size:15px;line-height:1.32;color:#fafafa}.dash-theme .dash-task-title small{display:block;color:#a3a3a3;font-size:12px;font-weight:400;margin-top:3px}
.dash-theme .dash-check{width:34px;height:34px}.dash-theme .dash-check input{appearance:none;display:grid;place-items:center;border:1.5px solid #737373;border-radius:50%;background:#181818}
.dash-theme .dash-check input:checked{background:#e5e5e5;border-color:#e5e5e5}.dash-theme .dash-check input:checked::after{content:"✓";color:#181818;font-size:13px;font-weight:730}
.dash-theme .dash-card-body{background:#262626;border-color:#383838;padding-inline:14px}.dash-theme .dash-properties :is(input:not([type=checkbox]),select,textarea),
.dash-theme #panel :is(input:not([type=checkbox]),select,textarea){background:#181818;border-color:#494949;color:#fafafa}
.dash-theme :is(.tool,.dash-quick,.dash-metric,.dash-picker-tabs .chip,.dash-moods .chip){background:#262626;border-color:#3a3a3a;color:#ededed}.dash-theme :is(.dash-moods,.dash-picker-tabs) .chip[aria-pressed=true]{background:#e5e5e5;color:#181818}
.dash-theme .dash-edit-actions .primary,.dash-theme #panel .primary{background:#e5e5e5;color:#181818}
.dash-theme .dash-reason{background:#3b2b1d;color:#ffc182}.dash-theme .dash-reason.due-today{background:#353120;color:#eadba1}.dash-theme .dash-quick{background:#353535}
.dash-theme .dash-aux-row{background:#262626;border:0;margin-top:7px;border-radius:14px;padding:10px 12px}.dash-theme .dash-aux-row input{accent-color:#e5e5e5}.dash-theme .dash-rail-group{grid-template-columns:repeat(3,minmax(0,1fr))}.dash-theme .dash-metric b{font-size:clamp(13px,3.8cqw,17px)}
.dash-theme #panel,.dash-theme #toast{color:#fafafa;background:#181818;border-color:#303030}.dash-theme #panel :is(.check,.pickrow,fieldset){border-color:#393939}.dash-theme #panel .close{background:#333;color:#fff}
.dash-progress{display:grid;gap:12px;margin-top:18px}.dash-progress-bars{height:92px;display:flex;align-items:end;gap:8px;padding:10px 0 0}.dash-progress-bars i{flex:1;background:#ffa626;border-radius:5px 5px 0 0}
@container(max-width:440px){.dash-theme .dash-section{padding:16px}.dash-theme .dash-section h2{font-size:19px}.dash-theme .dash-meter h2{font-size:24px}.dash-theme .dash-task-head{padding-inline:6px 9px}.dash-theme .dash-attention .dash-task-title{flex-basis:100%}}

.dash-theme .dash-chips{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
.dash-theme .dash-chips-compact{padding:0 12px 10px}.dash-theme .dash-chips-indent{padding-left:48px}
.dash-theme .dash-card:has(.dash-chips-compact) .dash-task-head{min-height:44px;padding-bottom:3px}
.dash-theme .dash-prop-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:5px 8px;min-height:27px;border:0;border-radius:8px;background:#353535;color:#ececec;font-size:12px;font-weight:600;text-align:left;line-height:1.28}
.dash-theme .dash-prop-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.dash-theme .dash-prop-chip .property-icon{width:13px;height:13px}
.dash-theme .dash-chips-compact .dash-prop-chip{font-size:11px;min-height:25px;padding:4px 7px}
.dash-theme button.dash-prop-chip:hover{filter:brightness(1.22)}
.dash-theme .dash-prop-tag{background:#293a34;color:#bcddcc}.dash-theme .dash-prop-goal{background:#393146;color:#e0caf3}
.dash-theme .dash-prop-priority{background:#3b3226;color:#ead4a6}.dash-theme .dash-prop-late{background:#422f29;color:#f5b5a3}
.dash-theme .dash-steps-box{margin:12px 0 0;background:#1a1a1a;border:1px solid #3b3b3b;border-radius:14px;padding:13px 14px}
.dash-steps-head{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#b9b9b9;font-size:12px}
.dash-steps-head h3{display:inline-flex;align-items:center;gap:7px;margin:0;color:#fafafa;font-size:16px;letter-spacing:-.02em}
.dash-steps-head .property-icon{width:16px;height:16px}
.dash-step-progress{display:block;width:100%;height:5px;margin:9px 0 7px;border:0;border-radius:3px;background:#3a3a3a;overflow:hidden;accent-color:#f6a844}
.dash-step-progress::-webkit-progress-bar{background:#3a3a3a}.dash-step-progress::-webkit-progress-value{background:#f6a844;border-radius:3px}.dash-step-progress::-moz-progress-bar{background:#f6a844}
.dash-theme .dash-steps-box .step-list{padding:0;margin:0}.dash-theme .dash-steps-box .step-row{min-height:40px;padding:0;border-bottom:1px solid #333;background:none;color:#eee;font-size:14px}.dash-theme .dash-steps-box .step-row label{min-height:40px;gap:9px}
.dash-theme .dash-steps-box .step-row input{width:17px;height:17px;accent-color:#e5e5e5;flex:none}.dash-theme .dash-steps-box .step-row input:checked+span{color:#aaa}
.dash-step-add{background:none;color:#ddd;padding:8px 0 0;font-size:13px;font-weight:650}
.dash-value-choice{display:flex;width:100%;justify-content:space-between;gap:10px;padding:10px 12px;margin:5px 0;background:#262626;color:#eee;border-radius:9px;text-align:left}
.dash-value-choice[aria-pressed=true]{background:#e5e5e5;color:#181818}
.dash-field-group{margin:0 0 12px;padding:4px 10px 9px;border-radius:12px}
.dash-theme .dash-steps-box .step-row label{border:0}.dash-theme .dash-steps-box .step-row{border-bottom-color:#333}

.dash-theme .dash-progress-display{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}
.dash-theme .dash-progress-display .dash-tinybar{width:37px;height:5px;margin:0}.dash-theme .dash-steps-head .dash-progress-display .dash-tinybar{width:60px;height:6px}
.dash-theme .dash-mini-ring{flex:none;width:15px;height:15px;border-radius:50%;background:conic-gradient(#f6a844 var(--fill),#505050 0);position:relative}
.dash-theme .dash-mini-ring:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#353535}
.dash-theme .dash-steps-head .dash-mini-ring{width:23px;height:23px}.dash-theme .dash-steps-head .dash-mini-ring:after{inset:3.5px;background:#1a1a1a}
.dash-theme .dash-steps-head{margin-bottom:6px}.dash-theme .dash-steps-indicator{display:flex;align-items:center;gap:6px;margin-left:auto}
.dash-theme .dash-step-mode{height:30px;width:33px;padding:0;border-radius:9px;background:#2d2d2d;color:#e5e5e5;font-size:17px;font-weight:650}
.dash-theme .dash-step-mode:hover{background:#404040}
.dash-theme .dash-value-choice .dash-choice-preview{display:flex;align-items:center;gap:8px;color:inherit}.dash-theme .dash-value-choice .dash-mini-ring:after{background:#262626}.dash-theme .dash-value-choice[aria-pressed=true] .dash-mini-ring:after{background:#e5e5e5}

.dash-theme .dash-steps-only{margin:0 12px 12px}.dash-theme .dash-steps-toggle{background:#39342d;color:#f4dfbe}
.dash-theme .dash-steps-toggle[aria-expanded=true]{background:#514335}.dash-theme .dash-steps-label{letter-spacing:.005em}
.dash-theme .dash-steps-chevron{width:5px;height:5px;flex:none;border:solid currentColor;border-width:0 1px 1px 0;transform:rotate(45deg);margin:0 2px 3px 1px}
.dash-theme .dash-steps-toggle[aria-expanded=true] .dash-steps-chevron{transform:rotate(225deg);margin:3px 2px 0 1px}
.dash-theme .dash-mode-option{min-height:37px;display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;align-items:center;padding:3px 5px}
.dash-mode-option input{margin:0;accent-color:#f6a844}.dash-mode-option .dash-progress-display{color:#dcdcdc}
.dash-theme .dash-finished>summary{padding:5px 0;min-height:28px;display:list-item}

.card-shell .kanban-plan-icon{display:inline-grid;place-items:center;min-width:34px;height:30px;padding:0;border:1px solid #dfe7dd;background:#f8faf7;color:#466451;border-radius:8px}
.card-shell .kanban-plan-icon .property-icon{width:16px;height:16px}.card-shell .kanban-plan-icon.is-planned{background:#deeedf;color:#285b3f;border-color:#cfe2d1}.card-shell .kanban-plan-icon:hover{background:#ecefea}
.board .card-shell[draggable=true] .card{-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.board.touch-moving{scroll-snap-type:none;cursor:grabbing}.board .lane.drag-target{background:#e0ebe0;outline:2px solid #80a78a;outline-offset:-2px}.board .touch-source{opacity:.42}
.touch-ghost{position:fixed;left:0;top:0;z-index:2000;pointer-events:none;background:#fff;color:#1f2c24;border:1px solid #bed3c0;border-radius:14px;padding:11px 15px;font-size:14px;font-weight:690;box-shadow:0 12px 30px #213c302b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#panel .task-detail .panelhead h2{overflow-wrap:anywhere;line-height:1.24;font-size:22px}
.task-rename{background:none;color:var(--muted);font-size:12px;padding:6px 0 11px;text-align:left}.task-rename:hover{text-decoration:underline}
.task-value-list{display:grid;gap:4px;padding-block:4px}
.task-value-row{display:grid;grid-template-columns:minmax(90px,36%) minmax(0,1fr) 10px;width:100%;gap:7px;align-items:center;text-align:left;padding:9px 10px;min-height:40px;background:#f4f6f2;border-radius:10px;font-size:14px}
button.task-value-row:hover{background:#e8eee6}.task-value-label{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:12px;min-width:0;overflow-wrap:anywhere}
.task-value-text{color:inherit;font-weight:650;overflow-wrap:anywhere;min-width:0}.task-value-text.is-empty,.task-value-arrow{color:var(--muted);font-weight:400}.task-value-arrow{justify-self:end}
.task-value-readonly{background:transparent}.task-note-value .task-value-row{grid-template-columns:minmax(0,1fr) 12px;align-items:start;margin-top:8px}
.task-note-value .task-value-text{grid-column:1;grid-row:2;white-space:pre-wrap;font-size:14px;font-weight:475}.task-note-value .task-value-arrow{grid-column:2;grid-row:1}
.task-detail-steps{margin-top:13px;border:1px solid var(--edge);border-radius:11px;padding:7px 10px 10px}
.task-option{display:flex;width:100%;justify-content:space-between;gap:8px;align-items:center;min-height:40px;padding:9px 11px;margin:5px 0;background:#f4f6f2;color:var(--ink);border-radius:10px;text-align:left}.task-option[aria-pressed=true]{background:#e0ede0;font-weight:700}
.dash-theme .task-value-row,.dash-theme .task-option{background:#262626;color:#f5f5f5}.dash-theme .task-value-row:hover,.dash-theme .task-option[aria-pressed=true]{background:#343434}.dash-theme .task-value-readonly{background:transparent}
@container(max-width:620px){.card-shell .kanban-plan-icon{min-width:38px;height:34px}}

.nav-glyph{display:block;width:19px;height:19px;flex:none}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.hero-title-row{display:flex;align-items:center;justify-content:space-between;gap:14px}.hero>div{flex:1;min-width:0}
.hero .hero-add{background:#1f2c24;color:white;display:grid;place-items:center;min-height:0;padding:0;width:42px;height:42px;border-radius:12px;flex:none}.hero-add .nav-glyph{width:23px;height:23px}
.tools .views,.tools .controls{width:auto;gap:4px;max-width:100%}.tools .views{overflow-x:auto}.tools .controls{background:#e8eae4;padding:4px;border-radius:12px}
.tools .nav-icon-button{position:relative;width:38px;height:36px;padding:0;display:grid;place-items:center;flex:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.tools .nav-icon-button.nav-has-setting:after{content:"";position:absolute;top:5px;right:5px;width:5px;height:5px;border-radius:50%;background:#39724e}
.tools .nav-icon-button:hover,.tools .nav-icon-button:focus-visible{background:#f8faf7}
.tools .nav-add-view{margin-left:3px}.tools .nav-icon-button[aria-pressed=true]{color:#2d573b;background:#fff}
.lanehead .lane-plus{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:transparent;color:var(--green);flex:none;margin-inline-start:auto;padding:0}
.lanehead .lane-plus .nav-glyph{width:17px;height:17px}.lanehead .lane-plus:hover{background:#f4f7f2}
.lane .laneadd{min-height:40px}.lane .laneadd:hover{background:#f0f3ed}
.nav-choice-set{margin:12px 0;border:1px solid var(--edge);border-radius:11px;padding:8px 10px 10px}
.nav-choice-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.nav-choice{position:relative;display:grid;place-items:center;height:38px;cursor:pointer}
.nav-choice input{appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;border:1px solid var(--edge);border-radius:8px;cursor:pointer;background:#f8faf7}
.nav-choice input:checked{border-color:#619173;background:#dcebdd}
.nav-choice>span[aria-hidden]{position:relative;pointer-events:none}
@container(max-width:620px){.hero .hero-add{width:39px;height:39px}.tools{justify-content:flex-start}.tools .nav-icon-button{width:34px;height:35px}.tools .views,.tools .controls{flex:none}.tools .controls{width:max-content}.lanehead .lane-plus{width:34px;height:33px}}

/* Same dark palette as the dashboard, without reusing its single-column layout. */
html.deeds-theme{color-scheme:dark;--bg:#0c0c0c;--ink:#fafafa;--muted:#a3a3a3;--edge:#303030;--green:#ededed;--white:#181818;--shade:#262626;--status-backlog:#919191;--status-ready:#eea654;--status-doing:#8bb9f7;--status-done:#92cba2;--nav-knob:#262626}
.deeds-theme body{background:var(--bg);font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.deeds-theme .stage,.deeds-theme .top{background:var(--bg)}.deeds-theme .top{border-color:#202020}
.deeds-theme .brand i,.deeds-theme .screens{background:var(--shade);color:#ddd}.deeds-theme .screens .chip{color:#aaa}.deeds-theme .screens .chip[aria-pressed=true]{background:var(--white);color:#fff}
.deeds-theme .stage.phone{box-shadow:0 0 0 1px #272727,0 0 35px #0007}
.deeds-theme .hero h1{font-size:clamp(35px,10cqw,46px);margin:5px 0 8px;line-height:1.04;font-weight:800;letter-spacing:-.05em}
.deeds-theme .eyebrow,.deeds-theme .sectionline{color:var(--muted)}.deeds-theme .eyebrow:before{display:none}
.deeds-theme .hero .hero-add{background:#e5e5e5;color:#181818;border-radius:50%}
.deeds-theme .tools :is(.views,.controls){background:var(--shade);border-radius:13px;--nav-knob:#262626}
.deeds-theme .tools .nav-icon-button{color:#bdbdbd}.deeds-theme .tools .nav-icon-button:hover,.deeds-theme .tools .nav-icon-button:focus-visible{background:#353535;color:#fafafa}
.deeds-theme .tools .nav-icon-button[aria-pressed=true]{color:#fafafa;background:#181818;box-shadow:0 1px 3px #ffffff18}
.deeds-theme .tools .nav-icon-button.nav-has-setting:after{background:#f6a844}
.deeds-theme :is(.lane,.tabwrap,.goal-card,.day-block){background:var(--white);border:1px solid var(--edge);border-radius:20px}
.deeds-theme .lane{padding:10px}.deeds-theme .lanehead{font-size:14px}.deeds-theme .lanehead .n{color:#c6c6c6;background:#292929;border-radius:20px;padding:1px 6px}
.deeds-theme .lanehead .lane-plus,.deeds-theme .lane .laneadd{color:#ddd}.deeds-theme .lanehead .lane-plus:hover,.deeds-theme .lane .laneadd:hover{background:#303030}
.deeds-theme .lane .laneadd{border:1px solid transparent}.deeds-theme .board .lane.drag-target{background:#241d16;outline-color:#d9893c}
.deeds-theme .card-shell,.deeds-theme .card-shell .card,.deeds-theme .goal-task{background:var(--shade);color:var(--ink);border-color:#343434;box-shadow:none}.deeds-theme .card-shell{border-radius:15px}
.deeds-theme .card-shell .card:hover,.deeds-theme .goal-task:hover{background:#303030}
.deeds-theme .card-shell .kanban-plan-icon{background:transparent;color:#b9b9b9;border-color:#404040}
.deeds-theme .card-shell .kanban-plan-icon:hover{background:#343434}.deeds-theme .card-shell .kanban-plan-icon.is-planned{background:#4b3723;border-color:#936332;color:#ffca89}
.deeds-theme .pill{background:#353535;color:#ececec}.deeds-theme .pill.tag{background:#293a34;color:#bcddcc}.deeds-theme .pill.goal-pill{background:#393146;color:#e0caf3}.deeds-theme .pill.late{background:#422f29;color:#f5b5a3}
.deeds-theme .dot{background:var(--status-backlog)}.deeds-theme .dot.tone1{background:var(--status-ready)}.deeds-theme .dot.tone2{background:var(--status-doing)}.deeds-theme .dot.tone3{background:var(--status-done)}
.deeds-theme :is(th,td){border-color:#303030}.deeds-theme :is(th,.group-row td){background:#262626;color:#d4d4d4}
.deeds-theme :is(.step-row,.check,.property-row,.pickrow){border-color:#3a3a3a}.deeds-theme input[type=checkbox]{accent-color:#e5e5e5}
.deeds-theme :is(.tool,.mini,.close){background:#2c2c2c;color:#ededed;border-color:#404040}.deeds-theme .tool.active{background:#e5e5e5;color:#181818;border-color:#e5e5e5}
.deeds-theme :is(.tool,.mini,.close):hover{filter:brightness(1.18)}.deeds-theme .danger{color:#f5b5a3}
.deeds-theme #panel{background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:0 18px 65px #000a}.deeds-theme #panel::backdrop{background:#0009}
.deeds-theme #panel :is(input:not([type=checkbox],[type=radio]),select,textarea){background:#262626;color:var(--ink);border-color:#484848}
.deeds-theme #panel .primary{background:#e5e5e5;color:#181818}
.deeds-theme .task-value-row,.deeds-theme .task-option{background:var(--shade);color:#f5f5f5}.deeds-theme .task-value-row:hover,.deeds-theme .task-option[aria-pressed=true]{background:#353535}.deeds-theme .task-value-readonly{background:transparent}
.deeds-theme .nav-choice input{background:#262626;border-color:#414141}.deeds-theme .nav-choice input:checked{background:#433224;border-color:#ce9152}
.deeds-theme .nav-choice input:checked+span{color:#ffcb8e}
.deeds-theme :is(button,input,select,textarea):focus-visible{outline-color:#e0a76e}
.deeds-theme .touch-ghost{background:#333;color:#fafafa;border-color:#ad753e;box-shadow:0 12px 30px #0009}
.deeds-theme #toast{background:#e5e5e5;color:#181818;border:1px solid #444}

.deeds-theme .kanban-step-toggle{display:inline-flex;align-items:center;gap:6px;min-height:29px;background:#3a332a;color:#f0d7b4;font-weight:650}
.deeds-theme .kanban-step-toggle:hover,.deeds-theme .kanban-step-toggle[aria-expanded=true]{background:#473c2e}
.deeds-theme .kanban-chevron{width:5px;height:5px;border:solid currentColor;border-width:0 1px 1px 0;transform:rotate(45deg);margin:0 2px 3px 1px}
.deeds-theme .kanban-step-toggle[aria-expanded=true] .kanban-chevron{transform:rotate(225deg);margin:3px 2px 0 1px}
.deeds-theme .kanban-steps{margin:0 8px 8px;border:1px solid #3b3b3b;border-radius:10px;background:#202020}
.deeds-theme .kanban-steps .step-list{padding:1px 7px}.deeds-theme .kanban-steps .step-row{border:0}.deeds-theme .kanban-steps .step-row+.step-row{border-top:1px solid #363636}
.deeds-theme .kanban-steps .step-row label{min-height:30px;gap:6px;overflow-wrap:anywhere}
.deeds-theme .dash-progress-display{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}
.deeds-theme .dash-progress-display .dash-tinybar{width:30px;height:5px;margin:0}
.deeds-theme .dash-mini-ring{flex:none;width:14px;height:14px;border-radius:50%;background:conic-gradient(#f6a844 var(--fill),#645748 0);position:relative}
.deeds-theme .dash-mini-ring:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#3a332a}
.kanban-step-settings{margin-bottom:13px}.kanban-step-settings .panelnote{margin:8px 0 3px}.kanban-step-settings .dash-mode-option input{accent-color:#f6a844}

.deeds-theme .kanban-note-preview{display:flex;align-items:flex-start;gap:6px;margin-top:8px;color:#b8b8b8;font-size:12px;line-height:1.35;min-width:0}
.deeds-theme .kanban-note-preview .property-icon{margin-top:1px;color:#9c9c9c}
.deeds-theme .kanban-note-preview-text{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;min-width:0;overflow:hidden;overflow-wrap:anywhere;white-space:pre-line}

.deeds-theme .task-note-preview-button{display:block;width:100%;text-align:left;padding:7px 11px 9px;background:transparent;border-top:1px solid #373737;color:var(--ink)}
.deeds-theme .task-note-preview-button:hover{background:#303030}.deeds-theme .task-note-preview-button .kanban-note-preview{margin:0}
.dash-theme .dash-bottom-note{display:flex;padding:7px 11px 10px}.dash-theme .dash-card-body .dash-bottom-note{padding:9px 0 0}.dash-theme .dash-bottom-note .dash-prop-notes{font-weight:500;max-width:100%}
.deeds-theme .goal-task-card{background:var(--shade);border:1px solid #343434;border-radius:12px;overflow:hidden;margin:6px 0}
.deeds-theme .goal-task-card .goal-task{margin:0;padding:9px 10px;font-weight:650}.deeds-theme .goal-step-action{margin:1px 8px 7px}

.board-fields-list{position:relative}.board-fields-list .property-row{min-height:42px}
.board-field-grip{width:26px;height:34px;flex:none;display:grid;place-items:center;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:grab;background:transparent;color:var(--muted);padding:0;border-radius:7px}
.board-field-grip:hover,.board-field-grip:focus-visible{background:#363636;color:#fafafa}.board-field-grip:active{cursor:grabbing}
.board-field-source{opacity:.48}.board-drop-before{box-shadow:0 -2px 0 #f6a844}.board-drop-end{box-shadow:0 2px 0 #f6a844}
.board-note-setting{margin-top:7px}.board-note-pinned{color:var(--muted);font-size:11px;margin-left:4px}
.tools{position:relative;display:flex;justify-content:space-between;flex-wrap:nowrap;width:max-content;max-width:100%;min-width:min(220px,100%);gap:8px}
.tools .views{flex:1 1 auto;min-width:0}
.tools .view-more{flex:0 0 42px;width:42px;height:42px;background:#282828;color:#f4f4f4;border-radius:13px;font-size:0}
.tools .view-more[aria-expanded=true]{background:#363636;color:#ffad57}
.tools .view-popover{position:absolute;z-index:10;right:0;top:calc(100% + 7px);display:grid;min-width:min(218px,100%);max-width:100%;padding:5px;background:#222;color:#f4f4f4;border:1px solid #424242;border-radius:13px;box-shadow:0 10px 24px #0008}
.tools .view-popover .nav-icon-button{display:flex;width:100%;height:auto;min-height:42px;align-items:center;gap:10px;padding:8px 26px 8px 12px;text-align:left;white-space:normal;overflow-wrap:anywhere}
.tools .view-popover .nav-glyph{flex:none}
.tools .view-popover .nav-has-setting:after{top:calc(50% - 2px);right:12px}
.view-popover hr{width:calc(100% - 16px);border:0;border-top:1px solid #444;margin:4px 8px}
.goal-controls{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}
html[data-integrated] dialog{position:fixed;inset:auto 0 auto;top:var(--editor-top,12px);max-height:var(--editor-height,75vh);margin:0 auto;border-radius:19px;overscroll-behavior:contain}
html[data-integrated] dialog[open]{overflow:hidden}
html[data-integrated] dialog form{display:flex;flex-direction:column;overflow:hidden;padding:0;max-height:var(--editor-height,75vh)}
html[data-integrated] dialog .panelhead{flex:none;padding:14px 16px 8px;margin:0}
html[data-integrated] dialog .panelbody{padding:4px 16px 9px;min-height:0;overflow-y:auto;overscroll-behavior:contain}
html[data-integrated] dialog .panelactions{flex:none;margin:0;padding:8px 16px 13px;border-top:1px solid var(--edge)}

html[data-integrated] .top,html[data-integrated] .eyebrow,
html[data-integrated=dashboard] .hero,html[data-integrated=dashboard] .foot{display:none}
html[data-integrated] .stage{min-height:0}
html[data-integrated] .page{padding-top:12px;padding-bottom:14px}
/* Mobile Shell menu sits beside the board's title and +. */
@media(max-width:620px){
 html[data-integrated=deeds] .page{padding-top:4px}
 html[data-integrated=deeds] .hero-title-row{padding-inline-end:52px;min-height:44px}
 /* The padding should scroll with the lanes, not mask a fixed left strip. */
 html[data-integrated=deeds] .board{margin-inline-start:-17px;padding-inline-start:17px;scroll-padding-inline:17px}
}
html[data-integrated=dashboard] body,html[data-integrated=dashboard] .stage{background:transparent}
html[data-integrated=dashboard] .page{padding:0;max-width:none}
html[data-integrated=dashboard] .dash-section:last-child{margin-bottom:0}
/* Host-selected light palette; keep the same layout and controls in both modes. */
html[data-theme=light]{
  color-scheme:light;--bg:#f7f7f7;--ink:#252525;--muted:#606060;--edge:#e1e1e1;
  --green:#323232;--white:#fff;--shade:#f5f5f5;--light-hover:#ebebeb;
  --light-accent:#905219;--light-warm:#faefe1;--light-warm-active:#f5e3cb;
  --status-backlog:#747474;--status-ready:#9c611c;--status-doing:#3c689a;--status-done:#39704b;
}
html.dash-theme[data-theme=light]{--bg:#fff}
[data-theme=light] :is(body,.stage,.top){background:var(--bg)}
html[data-integrated=dashboard][data-theme=light] :is(body,.stage){background:transparent}
[data-theme=light] .top{border-color:var(--edge)}
[data-theme=light] .stage.phone{box-shadow:0 0 0 1px var(--edge),0 0 35px #0001}
[data-theme=light] :is(.brand i,.screens,.dash-tabs){background:var(--shade);color:var(--ink)}
[data-theme=light] :is(.screens .chip,.dash-tabs button){color:var(--muted)}
[data-theme=light] :is(.screens .chip,.dash-tabs button)[aria-pressed=true]{background:var(--white);color:var(--ink);box-shadow:0 1px 3px #0002}
[data-theme=light] :is(button,input,select,textarea):focus-visible{outline-color:var(--light-accent)}
[data-theme=light] :is(.hero .hero-add,#panel .primary,.dash-edit-actions .primary,#toast){background:var(--green);color:#fff;border-color:var(--green)}
[data-theme=light] .tools :is(.views,.controls){background:#ececec}
[data-theme=light] .tools .nav-icon-button{color:var(--muted)}
[data-theme=light] .tools .nav-icon-button:is(:hover,:focus-visible){background:var(--light-hover);color:var(--ink)}
[data-theme=light] .tools .nav-icon-button[aria-pressed=true]{color:var(--ink);background:var(--white);box-shadow:0 1px 3px #0002}
[data-theme=light] .tools .nav-has-setting:after{background:var(--light-accent)}
[data-theme=light] .tools .view-more{background:#ececec;color:var(--ink)}
[data-theme=light] .tools .view-more[aria-expanded=true]{background:var(--light-warm);color:var(--light-accent)}
[data-theme=light] .tools .view-popover{background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:0 10px 24px #0002}
[data-theme=light] .view-popover hr{border-color:var(--edge)}
[data-theme=light] :is(.lane,.tabwrap,.goal-card,.day-block,.dash-section){background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:none}
[data-theme=light] .lanehead .n{color:var(--muted);background:var(--shade)}
[data-theme=light] :is(.lanehead .lane-plus,.lane .laneadd){color:var(--muted)}
[data-theme=light] :is(.lanehead .lane-plus,.lane .laneadd):hover{background:var(--light-hover)}
[data-theme=light] .board .lane.drag-target{background:var(--light-warm);outline-color:var(--light-accent)}
[data-theme=light] :is(.card-shell,.card-shell .card,.goal-task,.goal-task-card,.dash-card,.dash-card-body){background:var(--shade);color:var(--ink);border-color:var(--edge)}
[data-theme=light] :is(.card-shell .card,.goal-task,.task-note-preview-button):hover{background:var(--light-hover)}
[data-theme=light] .card-shell .kanban-plan-icon{background:transparent;color:var(--muted);border-color:#cfcfcf}
[data-theme=light] .card-shell .kanban-plan-icon:hover{background:var(--light-hover)}
[data-theme=light] .card-shell .kanban-plan-icon.is-planned{background:var(--light-warm);color:var(--light-accent);border-color:#d5a974}
[data-theme=light] :is(.pill,.dash-prop-chip){background:#e8e8e8;color:#414141}
[data-theme=light] :is(.pill.tag,.dash-prop-tag){background:#e0ede5;color:#2d5943}
[data-theme=light] :is(.pill.goal-pill,.dash-prop-goal){background:#ece4f5;color:#5a3f77}
[data-theme=light] .dash-prop-priority{background:#f5ecd8;color:#70501c}
[data-theme=light] :is(.pill.late,.dash-prop-late){background:#f8e6e1;color:#873a2b}
[data-theme=light] :is(th,td,.step-row,.check,.property-row,.pickrow,.task-note-preview-button){border-color:var(--edge)}
[data-theme=light] :is(th,.group-row td){background:var(--shade);color:var(--ink)}
[data-theme=light] :is(.tool,.mini,.close,.dash-quick,.dash-metric,.dash-picker-tabs .chip,.dash-moods .chip,.dash-step-mode,.dash-value-choice){background:var(--shade);color:var(--ink);border-color:var(--edge)}
[data-theme=light] :is(.tool,.mini,.close,.dash-step-mode,button.dash-prop-chip):hover{background:var(--light-hover);filter:none}
[data-theme=light] :is(.tool.active,.dash-value-choice[aria-pressed=true],.dash-picker-tabs .chip[aria-pressed=true],.dash-moods .chip[aria-pressed=true]){background:var(--green);color:#fff;border-color:var(--green)}
[data-theme=light] .danger{color:#93382b}
[data-theme=light] #panel{background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:0 18px 65px #0003}
[data-theme=light] #panel::backdrop{background:#0005}
[data-theme=light] :is(#panel,.dash-properties) :is(input:not([type=checkbox],[type=radio]),select,textarea){background:var(--shade);color:var(--ink);border-color:#cacaca}
[data-theme=light] #panel :is(.check,.pickrow,fieldset){border-color:var(--edge)}
[data-theme=light] :is(.task-value-row,.task-option){background:var(--shade);color:var(--ink)}
[data-theme=light] :is(.task-value-row:hover,.task-option[aria-pressed=true],.board-field-grip:hover,.board-field-grip:focus-visible){background:var(--light-hover);color:var(--ink)}
[data-theme=light] .task-value-readonly{background:transparent}
[data-theme=light] :is(input[type=checkbox],.dash-aux-row input){accent-color:var(--green)}
[data-theme=light] :is(.nav-choice input,.dash-check input){background:var(--white);border-color:#aaa}
[data-theme=light] .nav-choice input:checked{background:var(--light-warm);border-color:var(--light-accent)}
[data-theme=light] .nav-choice input:checked+span{color:var(--light-accent)}
[data-theme=light] .touch-ghost{background:var(--white);color:var(--ink);border-color:var(--light-accent);box-shadow:0 12px 30px #0003}
[data-theme=light] :is(.kanban-step-toggle,.dash-steps-toggle){background:var(--light-warm);color:#684115}
[data-theme=light] :is(.kanban-step-toggle,.dash-steps-toggle):is(:hover,[aria-expanded=true]){background:var(--light-warm-active)}
[data-theme=light] :is(.kanban-steps,.dash-steps-box){background:var(--white);border-color:var(--edge)}
[data-theme=light] :is(.kanban-steps .step-row+.step-row,.dash-steps-box .step-row){border-color:var(--edge);color:var(--ink)}
[data-theme=light] :is(.kanban-note-preview,.kanban-note-preview .property-icon,.dash-task-title small,.dash-steps-head,.dash-steps-box .step-row input:checked+span,.dash-clock,.dash-quote,.dash-mode-option .dash-progress-display){color:var(--muted)}
[data-theme=light] :is(.dash-task-title,.dash-steps-head h3,.dash-step-add,.dash-toolbar .tool){color:var(--ink)}
[data-theme=light] .dash-toolbar .primary{color:#fff}
[data-theme=light] .dash-toolbar .primary::before{background:var(--green)}
[data-theme=light] .dash-meter{background:#262626;color:#fff}
[data-theme=light] .dash-meter p{color:#ececec}
[data-theme=light] .dash-ring{background:conic-gradient(#ff9900 var(--percent),#777 0)}
[data-theme=light] .dash-ring span{background:#262626;color:#fff}
[data-theme=light] .dash-check input:checked{background:var(--green);border-color:var(--green)}
[data-theme=light] .dash-check input:checked::after{color:#fff}
[data-theme=light] .dash-reason{background:#ffeddc;color:#81491c}
[data-theme=light] .dash-reason.due-today{background:#f2f0db;color:#645921}
[data-theme=light] .dash-aux-row{background:var(--shade)}
[data-theme=light] .dash-step-progress{background:#e8dfd3}
[data-theme=light] .dash-step-progress::-webkit-progress-bar{background:#e8dfd3}
[data-theme=light] .dash-mini-ring{background:conic-gradient(#b77228 var(--fill),#d6c6b4 0)}
[data-theme=light] .dash-mini-ring::after{background:var(--light-warm)}
[data-theme=light] :is(.dash-steps-head,.dash-value-choice) .dash-mini-ring::after{background:var(--white)}
[data-theme=light] .dash-value-choice[aria-pressed=true] .dash-mini-ring::after{background:var(--green)}
.dash-add-anchor{position:relative;flex:none}
.dash-inline-picker{min-width:0;border-top:1px solid var(--edge);padding-top:8px}
.dash-inline-picker .tool[data-act=todayFromBoard]{width:100%;min-height:44px;text-align:left}
.dash-inline-picker .tool[data-act=todayFromBoard]::after{content:"＋";float:right}
.dash-inline-picker .tool[data-act=todayFromBoard][aria-expanded=true]::after{content:"−"}
.dash-inline-picker #dash-picker-content{min-width:0;padding:10px 0 0}
.dash-inline-picker #dash-picker-content :is(input[type=search],button.primary){font-size:16px}
.dash-inline-picker #dash-picker-content .pickrow input{width:17px;min-height:17px;flex:none}
.dash-title-edit,.dash-step-edit{display:inline-grid;flex:none;width:44px;min-height:44px;place-items:center;padding:0;background:transparent;color:inherit;border-radius:10px}
.dash-title-edit:hover,.dash-step-edit:hover{background:#8882}
.task-detail-steps .step-list{padding-inline:0}
.task-detail-steps .step-row label{min-width:0;min-height:44px;overflow-wrap:anywhere}
.task-detail-steps .step-row label input{flex:none}
.task-detail-steps .step-row .mini{flex:none}
.step-edit-error{color:inherit;font-weight:650}
.dash-theme .dash-steps-box .step-row label{flex:1;min-width:0;overflow-wrap:anywhere}
#panel :is(input:not([type=checkbox],[type=radio]),select,textarea){font-size:16px}
.dash-quick-form{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin:6px 0 12px;padding:12px;border:1px solid #414141;border-radius:13px;background:#1b1b1b;scroll-margin-block:14px}
.dash-quick-form[hidden]{display:none}
.dash-quick-form form{display:grid;gap:8px;padding:0}
.dash-quick-form label{font-size:13px;font-weight:650}
.dash-quick-form input{width:100%;min-height:44px;background:#232323;color:inherit;font-size:16px;border:1px solid #505050;border-radius:9px;padding:8px 11px}
.dash-quick-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.dash-quick-actions button{min-height:44px}
[data-theme=light] .dash-quick-form{background:#fffcf8;border-color:#dbcfc3}
[data-theme=light] .dash-quick-form input{background:#fffaf4;border-color:#cfc0b1}
.dash-quick-options{border-top:1px solid #414141;padding:3px 0}
.dash-quick-options summary{min-height:44px;padding:12px 1px;cursor:pointer;font-size:14px;font-weight:650}
.dash-quick-options summary span{margin-inline-start:5px;font-weight:400;opacity:.72}
.dash-quick-properties{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:7px 10px}
.dash-quick-properties .field{margin:0;min-width:0}
.dash-quick-properties :is(select,textarea){width:100%;min-height:44px;font-size:16px}
.dash-quick-properties input[type=checkbox]{width:auto;min-height:0}
.dash-quick-properties .field:has(textarea){grid-column:1/-1}
[data-theme=light] .dash-quick-options{border-color:#dbcfc3}
.dash-quick-form{
 color-scheme:dark;--quick-field:#232323;--quick-text:#f6f6f6;--quick-border:#555;--quick-muted:#aaa;
 --quick-action:#ededed;--quick-action-text:#171717;color:var(--quick-text)
}
[data-theme=light] .dash-quick-form{
 color-scheme:light;--quick-field:#fffaf4;--quick-text:#272220;--quick-border:#a89586;--quick-muted:#665d56;
 --quick-action:#272220;--quick-action-text:#fffaf4
}
.dash-today .dash-quick-form :is(input:not([type=checkbox]),select,textarea){
 color:var(--quick-text);background:var(--quick-field);border-color:var(--quick-border)
}
.dash-today .dash-quick-form :is(input,textarea)::placeholder{color:var(--quick-muted);opacity:1}
.dash-today .dash-quick-form select option{color:var(--quick-text);background:var(--quick-field)}
.dash-today .dash-quick-actions button.primary{color:var(--quick-action-text);background:var(--quick-action)}
.dash-today .dash-add-anchor button.primary{color:#181818}
[data-theme=light] .dash-today .dash-add-anchor button.primary{color:#fff}
.tools:has(#column-options:not([hidden])){display:grid;grid-template-columns:minmax(0,1fr) 42px 42px}
.tools #column-options{position:static;grid-column:1/-1;justify-self:end;width:min(100%,240px);min-width:0;max-height:min(65vh,420px);overflow:auto;overscroll-behavior:contain}
.column-option{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:5px 12px;border-radius:8px;cursor:pointer;overflow-wrap:anywhere}
.column-option:hover,.column-option:focus-within{background:color-mix(in srgb,currentColor 8%,transparent)}
.column-option input{width:18px;height:18px;flex-shrink:0;accent-color:#eaa353}
.card-shell[data-kanban-target=true]{outline:2px solid #e0a76e;outline-offset:-2px}
[data-theme=light] .card-shell[data-kanban-target=true]{outline-color:#915326}
/* Muted tints mark work status, not the tag or current-day badge. */
.deeds-theme .lane[data-lane="0"]{--lane-accent:#c8847d;--lane-label:#ecc0ba}
.deeds-theme .lane[data-lane="1"]{--lane-accent:#c7a962;--lane-label:#ebd5a5}
.deeds-theme .lane[data-lane="2"]{--lane-accent:#789cc6;--lane-label:#bfd3ec}
.deeds-theme .lane[data-lane="3"]{--lane-accent:#7ca489;--lane-label:#c4dfca}
.deeds-theme[data-theme=light] .lane[data-lane="0"]{--lane-accent:#ae5d54;--lane-label:#793a35}
.deeds-theme[data-theme=light] .lane[data-lane="1"]{--lane-accent:#a17a28;--lane-label:#6a501a}
.deeds-theme[data-theme=light] .lane[data-lane="2"]{--lane-accent:#547ea6;--lane-label:#345779}
.deeds-theme[data-theme=light] .lane[data-lane="3"]{--lane-accent:#599068;--lane-label:#326241}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]){
 background:color-mix(in srgb,var(--white),var(--lane-accent) 9%);
 border-color:color-mix(in srgb,var(--edge),var(--lane-accent) 36%);
}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .lanehead{color:var(--lane-label)}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .lanehead .dot{background:var(--lane-accent)}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .lanehead .n{
 background:color-mix(in srgb,var(--shade),var(--lane-accent) 18%);color:var(--lane-label);
}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) :is(.card-shell,.card-shell .card){
 background:color-mix(in srgb,var(--shade),var(--lane-accent) 12%);
}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .card-shell .card:hover{
 background:color-mix(in srgb,var(--shade),var(--lane-accent) 19%);
}
.lane-archive .lanehead{color:var(--muted)}
</style>
<div id="stage" class="stage">
<header class="top"><div class="topin"><span class="brand"><i>Ш</i> Шатровы <span class="trail">/ Личное</span></span><nav class="screens" aria-label="Экраны макета"><button class="chip" id="nav-deeds" aria-pressed="true">Дела</button><button class="chip" id="nav-dash" aria-pressed="false">Дашборд</button></nav><button class="device" id="device" aria-pressed="false">▯ Вид с телефона</button></div></header>
<main class="page"><div class="hero"><div><div class="eyebrow">Личное пространство · макет</div><div class="hero-title-row"><h1>Дела</h1><button class="primary hero-add" type="button" data-act="new" aria-label="Новая задача">＋</button></div><p class="summary" id="summary"></p></div></div>
<div class="tools"><nav class="views" id="views" aria-label="Представления"></nav><button type="button" class="chip nav-icon-button view-more" id="column-eye" data-act="columneye" aria-controls="column-options" aria-expanded="false" aria-label="Видимость колонок" title="Видимость колонок" hidden></button><button type="button" class="chip nav-icon-button view-more" id="view-more" data-act="viewmore" aria-controls="view-options" aria-expanded="false" aria-label="Настройки вида" title="Настройки вида">+</button><div class="view-popover" id="view-options" role="group" aria-label="Настройки вида" hidden></div><div class="view-popover" id="column-options" role="group" aria-label="Видимость колонок" hidden></div></div>
<div class="goal-controls" id="controls" hidden></div>
<div class="sectionline"><span id="caption"></span><span class="mobilehint" id="hint"></span></div>
<div id="content"></div><footer class="foot">Приватный пилот. Без импорта из Notion.</footer></main></div>
<dialog id="panel" aria-labelledby="paneltitle"></dialog><div class="toast" id="toast" role="status" hidden></div>
<script>
let bridge,deedsNotify,editorViewport;
function setEditorViewport(data){
 if(!Number.isFinite(data.top)||!(data.height>0))return;
 editorViewport={top:data.top,height:data.height};
 document.documentElement.style.setProperty('--editor-top',Math.round(data.top+8)+'px');
 document.documentElement.style.setProperty('--editor-height',Math.max(100,Math.round(data.height-18))+'px');
}
addEventListener('message',e=>{
 if(e.source===parent&&e.data?.type==='deeds:host-viewport'&&document.documentElement.dataset.integrated==='dashboard')setEditorViewport(e.data);
});
const pilotStorage=(()=>{
 let state=null,started=false;
 addEventListener('message',e=>{
  if(started||e.source!==parent||e.data?.type!=='shatrovy:deeds:init'||!e.ports[0])return;
  started=true;bridge=e.ports[0];state=e.data.state&&Object.keys(e.data.state).length?JSON.stringify(e.data.state):null;
  document.documentElement.dataset.integrated=e.data.mode;
  document.documentElement.dataset.theme=e.data.dark?'dark':'light';
  bridge.onmessage=({data})=>{
   if(data.type==='deeds:state'){
    state=JSON.stringify(data.state);dispatchEvent(new StorageEvent('storage',{key:'shatrovy.deeds.mock.v2',newValue:state}));
   }
   if(data.type==='deeds:message')deedsNotify?.(data.text);
   if(data.type==='deeds:viewport'&&data.height>0){
    document.documentElement.style.setProperty('--editor-top',Math.round(data.top+8)+'px');
    document.documentElement.style.setProperty('--editor-height',Math.max(100,Math.round(data.height-18))+'px');
   }
   if(data.type==='deeds:theme')document.documentElement.dataset.theme=data.dark?'dark':'light';
  };
  runDeeds(e.data.mode, e.data.targetTask);
 });
 return {getItem:()=>state,setItem:(_,value)=>{
  if(value===state)return;const base=state?JSON.parse(state):{};state=value;
  bridge.postMessage({type:'deeds:save',base,next:JSON.parse(value)});
 }};
})();
function runDeeds(mode,targetTask){

const $=s=>document.querySelector(s), panel=$('#panel');
const canceledStatus=4;
const S=['Бэклог','В работу','В процессе','Сделано','Отменено'];
const isActive=t=>!t.archived&&t.status!==3&&t.status!==canceledStatus;
const baseTags=['Дом','Работа','Покупки','Личное'];
const tagOptions=()=>[...new Set([...baseTags,...tasks.map(t=>t.tag).filter(v=>typeof v==='string'&&v.trim())])].map(n=>[n,n]);
const fields={
 status:{name:'Статус',type:'status'},tag:{name:'Тег',type:'tag'},due:{name:'Срок',type:'date'},priority:{name:'Приоритет',type:'priority'},created:{name:'Создано',type:'date'},today:{name:'На сегодня',type:'boolean'}
};
const moscowDayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'});
const DAY_MS=24*60*60*1000;
const relDate=(d=0)=>moscowDayFormat.format(new Date(Date.now()+d*DAY_MS));
const fmt=v=>v?new Date(v+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'}).replace(/\\.$/,''):'';
let tasks=[
[1,'Навести порядок на полке',0,'Дом',null,'',0,false],
[2,'Собрать список книг на зиму',0,'Личное',null,'',0,false],
[3,'Выбрать лампу для стола',0,'Покупки',5,'Средний',0,false],
[4,'Собрать референсы для съёмки',1,'Работа',1,'Высокий',0,false],
[5,'Подобрать три примера света',1,'Работа',0,'Средний',4,false],
[6,'Заказать фильтры для воды',1,'Покупки',null,'',0,true],
[7,'Собрать черновик презентации',2,'Работа',0,'Высокий',0,false],
[8,'Обновить список вещей для поездки',2,'Личное',-1,'Средний',0,false],
[9,'Разобрать папку с документами',3,'Дом',-1,'',0,false],
[10,'Записать идеи на неделю',3,'Личное',-2,'',0,false],
].map(([id,title,status,tag,d,priority,parent,today],i)=>({id,title,status,tag,due:d==null?'':relDate(d),priority,parent,today,created:relDate(-14+i),notes:''}));
let view=0,phone=false, views=[
{name:'Канбан',layout:'board',group:'status',sort:'',filter:'',visible:['tag','due']},
{name:'Таблица',layout:'table',group:'',sort:'',filter:'',visible:['status','tag','due','priority','created']},
{name:'Сегодня',layout:'table',group:'',sort:'due',filter:'',today:true,visible:['status','tag','due']}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const get=(t,k)=>k==='goal'?(goals.find(g=>g.id===t.goal)?.title||''):k==='progress'?(steps(t).length?doneCount(t)+'/'+steps(t).length:''):k==='status'?S[t.status]:k==='parent'?(tasks.find(p=>p.id===t.parent)?.title||''):k==='today'?(t.planned===todayDate()?'Да':''):fields[k]?.type==='boolean'?(t[k]?'Да':''):t[k]??'';
const vs=()=>linkBoard??views[view];
function list(){let v=vs(),a=tasks.filter(t=>!t.archived&&(!v.filter||v.filter===t.tag)&&(!v.today||(isActive(t)&&(t.planned===todayDate()||(t.due&&t.due<=relDate())))));if(v.sort)a.sort((x,y)=>{const a=get(x,v.sort),b=get(y,v.sort);if(a===''||b==='')return a===''?(b===''?0:1):-1;const n=v.sort==='priority'?['Низкий','Средний','Высокий'].indexOf(b)-['Низкий','Средний','Высокий'].indexOf(a):String(a).localeCompare(String(b),'ru',{numeric:true});return v.desc?-n:n});return a}
function laneKey(v,name,status){return status!=null?String(status):JSON.stringify([v.group||'',name])}
function columnIsShown(v,key){
 return typeof v.laneVisibility?.[key]==='boolean'?v.laneVisibility[key]:(key!=='3'&&key!=='archive')||!!kanbanHistory;
}
function kanbanGroups(items,v,includeTarget){
 const target=includeTarget&&highlightedTask&&byId(highlightedTask);
 let cards=v.group==='status'||kanbanHistory?items:items.filter(t=>t.status!==3);
 if(target&&!target.archived&&!cards.some(t=>t.id===target.id))cards=[target,...cards];
 return [...groups(cards),['Архив',tasks.filter(t=>t.archived&&(!v.filter||v.filter===t.tag||t.id===target?.id)),'archive']];
}
function renderBoard(v=vs(),items=list(),boardX=$('.board')?.scrollLeft){
 const target=highlightedTask&&byId(highlightedTask);
 const lanes=kanbanGroups(items,v,true).filter(([name,cards,status])=>columnIsShown(v,laneKey(v,name,status))||cards.some(t=>t.id===target?.id));
 $('#content').innerHTML='<div class="board" id="kanban-board">'+(lanes.length?lanes.map(([name,arr,status],i)=>laneMarkup(name,arr,status,v,i)).join(''):'<p class="empty">Все колонки скрыты. Верни нужные через кнопку с глазом.</p>')+'</div>';
 if(boardX!=null)$('#kanban-board').scrollLeft=boardX;
 if(highlightedTask&&!revealedTask)revealKanbanTask();
}
function renderColumnOptions(v=vs()){
 $('#column-options').innerHTML=kanbanGroups(list(),v,false).map(([name,,status])=>{
  const key=laneKey(v,name,status);
  return '<label class="column-option"><span>'+esc(name)+'</span><input type="checkbox" data-lane-key="'+esc(key)+'" '+(columnIsShown(v,key)?'checked':'')+'></label>';
 }).join('');
}
function groups(a){const k=vs().group;if(!k)return [['Все дела',a,null]];
if(k==='status')return S.map((s,i)=>[s,a.filter(t=>t.status===i),i]);
const keys=[...new Set(a.map(t=>get(t,k)||'Без значения'))];return (keys.length?keys:['Без значения']).map(s=>[s,a.filter(t=>(get(t,k)||'Без значения')===s),null]);}
const icons={
 target:['Цель','<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="3"/><circle cx="8" cy="8" r=".65" fill="currentColor"/>'],
 tag:['Тег','<path d="M2 3h6l6 6-5 5-6-6z"/><circle cx="5.6" cy="5.8" r=".65" fill="currentColor"/>'],
 date:['Календарь','<rect x="2.5" y="4" width="11" height="9.5" rx="1.5"/><path d="M5 2.5v3m6-3v3M3 7h10"/>'],
 flag:['Флаг','<path d="M4 13.5v-11c3-2 4 2 8 0v6c-4 2-5-2-8 0"/>'],
 clock:['Часы','<circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/>'],
 check:['Галочка','<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5 8 2 2 4-4"/>'],
 steps:['Список шагов','<path d="m2 5 1 1 2-2m-3 6 1 1 2-2m2-4h7m-7 5h7"/>'],
 text:['Текст','<path d="M2.5 4h11m-11 4h11m-11 4H10"/>'],
 number:['Число','<path d="m6 2.5-2 11m7-11-2 11m-6-7.5h11m-12 4h11"/>'],
 folder:['Папка','<path d="M2 5a1 1 0 0 1 1-1h4l1.5 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>'],
 person:['Человек','<circle cx="8" cy="5.1" r="2.6"/><path d="M3 13v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1"/>'],
 star:['Звезда','<path d="m8 2 1.8 3.7 4.2.6-3 2.9.7 4.2L8 11.5l-3.7 1.9.7-4.2-3-2.9 4.2-.6z"/>'],
};
const fieldGlyph={goal:'target',tag:'tag',due:'date',priority:'flag',created:'clock',today:'check',progress:'steps',notes:'text'};
function propertyIcon(k){const f=fields[k];return f?.icon||fieldGlyph[k]||({date:'date',number:'number',boolean:'check'}[f?.type]||'text')}
function glyph(k,icon=propertyIcon(k)){if(!Object.hasOwn(icons,icon))icon='text';return '<svg class="property-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" data-icon="'+icon+'">'+(icons[icon]||icons.text)[1]+'</svg>'}
function pill(t,k){const v=get(t,k), f=fields[k];if(v==='')return '';if(k==='status')return '<span class="pill" data-property="status" title="'+esc(f.name)+'"><i class="dot tone'+t.status+'"></i>'+esc(v)+'</span>';const str=f.type==='date'?fmt(v):f.type==='boolean'?f.name:v;return '<span data-property="'+k+'" title="'+esc(f.name)+'" class="pill '+(k==='tag'?'tag':k==='goal'?'goal-pill':k==='due'&&v<relDate()&&t.status!==3?'late':'')+'">'+glyph(k)+esc(str)+'</span>'}
function render(save=true){const boardX=$('.board')?.scrollLeft;document.documentElement.classList.toggle('dash-theme',screen==='dashboard');document.documentElement.classList.toggle('deeds-theme',screen==='deeds');if(save)persist();const a=list(),v=vs();
 if(screen==='dashboard')reportCalendarTasks();
 $('#summary').textContent=tasks.filter(isActive).length+' открытых · '+tasks.filter(t=>isActive(t)&&t.status===2).length+' в процессе';
 setViewOptions(false);
 const eye=$('#column-eye'),option=$('#column-options'),focused=document.activeElement?.dataset.laneKey,optionY=option.scrollTop;
 eye.hidden=screen!=='deeds'||goalsMode||v.layout!=='board';eye.innerHTML=navIcon('eye');
 if(!save&&!eye.hidden&&!option.hidden){
  renderColumnOptions(v);option.scrollTop=optionY;
  if(focused!==undefined)[...option.querySelectorAll('input')].find(input=>input.dataset.laneKey===focused)?.focus({preventScroll:true});
 }else setColumnOptions(false);
 $('#controls').hidden=true;$('#controls').replaceChildren();$('#view-more').innerHTML=navIcon('plus');
 $('#views').innerHTML=tabMarkup();$('#views').hidden=screen==='dashboard';
 $('#nav-dash').setAttribute('aria-pressed',String(screen==='dashboard'));
 $('#nav-deeds').setAttribute('aria-pressed',String(screen!=='dashboard'));
 const h=$('.hero h1'),action=$('.hero button');
 h.textContent=screen==='dashboard'?'Мой дашборд':goalsMode?'Цели':'Дела';
 action.dataset.act=screen==='dashboard'?'picker':goalsMode?'addgoal':'new';
 const addLabel=goalsMode?'Новая цель':'Новая задача';action.innerHTML=navIcon('plus');action.title=addLabel;action.setAttribute('aria-label',addLabel);
 if(screen==='dashboard'){
  $('#summary').textContent=new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});$('#controls').innerHTML='';$('#caption').textContent='';$('#hint').textContent='';
  $('.tools').hidden=true;action.hidden=true;const draft=$('#dash-composer');
  const keepDraft=draft&&!draft.hidden,focused=keepDraft&&draft.contains(document.activeElement)?document.activeElement:null;
  $('#content').innerHTML=dashboardMarkup();
  if(keepDraft){$('#dash-composer').replaceWith(draft);$('[data-act=addTodayMenu]').setAttribute('aria-expanded','true');focused?.focus({preventScroll:true});$('#dash-picker-content').onDashPickerRefresh?.()}const f=$('#finished-day');if(f)f.ontoggle=e=>{if(completedOpen!==e.currentTarget.open){completedOpen=e.currentTarget.open;persist()}};return
 }
 $('.tools').hidden=false;action.hidden=false;
 const config=goalsMode?'':[['filter',v.filter],['sort',v.sort],['group',v.group],['fields',false]].map(([k,on])=>navButton(k,k,null,null,!!on,true)).join('')+'<hr>';
 $('#view-options').innerHTML=config+viewMenuButton('addview','plus','Новое представление')+viewMenuButton('taborder','order','Порядок вкладок')+(goalsMode?'':viewMenuButton('history','group','Архив задач'));
 $('#caption').textContent='Задач: '+a.length+(v.today?' · Сегодня и просроченные':'');$('#hint').textContent=v.layout==='board'?'Листай колонки →':'Листай таблицу →';
 if(goalsMode){
 $('#summary').textContent='Фокус и прогресс по задачам';
 $('#controls').hidden=false;$('#controls').innerHTML='<button class="tool '+(goalBucket==='active'?'active':'')+'" data-act="goalactive">Активные · '+goals.filter(g=>!g.closed).length+'</button><button class="tool '+(goalBucket==='closed'?'active':'')+'" data-act="goalclosed">Завершённые · '+goals.filter(g=>g.closed).length+'</button>';
 $('#caption').textContent='';$('#hint').textContent='';$('#content').innerHTML=goalMarkup();return
 }
 if(v.layout==='board')renderBoard(v,a,boardX);
 else $('#content').innerHTML='<div class="tabwrap"><table><thead><tr><th>Название</th>'+v.visible.map(k=>'<th>'+esc(fields[k].name)+'</th>').join('')+'</tr></thead><tbody>'+groups(a).map(([name,arr])=>(v.group?'<tr class="group-row"><td colspan="'+(v.visible.length+1)+'">'+esc(name)+' · '+arr.length+'</td></tr>':'')+arr.map(t=>'<tr><td><button class="rowopen" data-act="task" data-id="'+t.id+'">'+(t.parent?'↳ ':'')+esc(t.title)+'</button>'+(t.parent?'<span class="parent">'+esc(get(t,'parent'))+'</span>':'')+'</td>'+v.visible.map(k=>'<td>'+(pill(t,k)||'<span aria-label="Пусто">·</span>')+'</td>').join('')+'</tr>').join('')).join('')+'</tbody></table>'+(a.length?'':'<div class="empty">Нет задач под этим фильтром.</div>')+'</div>';

}
const opts=(a,value)=>a.map(([k,n])=>'<option value="'+esc(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+esc(n)+'</option>').join('');
const sel=(n,items,value)=>'<select name="'+n+'">'+opts(items,value)+'</select>';
const field=(name,body)=>'<label class="field">'+esc(name)+body+'</label>';
const inputs=(n,value='',type='text',extra='')=>'<input name="'+n+'" type="'+type+'" '+extra+' value="'+esc(value)+'">';
const check=(n,name,c)=>'<label class="check">'+esc(name)+'<input type="checkbox" name="'+n+'" '+(c?'checked':'')+'></label>';
const fopts=()=>Object.entries(fields).map(([k,f])=>[k,f.name]);
let timer;function say(t){const a=$('#toast');a.textContent=t;a.hidden=false;clearTimeout(timer);timer=setTimeout(()=>a.hidden=true,2200)}
function show(title,note,html,label,save){panel.oncancel=null;panel.classList.toggle('phonepanel',phone||window.innerWidth<=620);panel.innerHTML='<form><div class="panelhead"><h2 id="paneltitle">'+esc(title)+'</h2><button class="close" type="button" aria-label="Закрыть">×</button></div><div class="panelbody">'+(note?'<p class="panelnote">'+esc(note)+'</p>':'')+html+'</div><div class="panelactions"><button type="button" class="tool cancel">Отмена</button><button type="submit" class="primary">'+esc(label)+'</button></div></form>';panel.querySelectorAll('.close,.cancel').forEach(b=>b.onclick=()=>panel.close());panel.querySelector('form').onsubmit=e=>{e.preventDefault();if(save(new FormData(e.target))===false)return;if(panel.open)panel.close();render()};if(!panel.open)panel.showModal();panel.querySelectorAll('textarea').forEach(el=>{growNote(el);el.addEventListener('input',()=>growNote(el))})}
const goals=[{id:1,title:'Запустить фотобота',closed:false},{id:2,title:'Подготовиться к поездке',closed:false}];
tasks[3].title='Подготовить референсы для съёмки';tasks[3].goal=1;
tasks[6].title='Собрать первый урок';tasks[6].goal=1;
tasks[7].goal=2;
// A former sample subtask becomes an actual step, not a separate card.
tasks=tasks.filter(t=>t.id!==5);
tasks.find(t=>t.id===7).steps=[
 {id:101,title:'Написать план',done:true},
 {id:102,title:'Снять примеры',done:true},
 {id:103,title:'Собрать урок',done:false}
];
tasks.find(t=>t.id===4).steps=[{id:104,title:'Подобрать три примера света',done:false}];
fields.goal={name:'Цель',type:'goal'};
fields.progress={name:'Шаги',type:'progress'};
const baseFieldKeys=['tag','due','priority','today','goal','notes'];
const fieldTypes={text:'Текст',date:'Дата',number:'Число',boolean:'Флажок'};
let template={visible:['tag','due','priority','today','goal','notes'],values:{}};
let goalsMode=false;
let moving=null, movingStep=null;
const storageKey='shatrovy.deeds.mock.v2';
try{const d=JSON.parse(pilotStorage.getItem(storageKey)||'null');if(Array.isArray(d?.tasks)&&Array.isArray(d.views)){tasks=d.tasks;views=d.views;goals.splice(0,goals.length,...d.goals);Object.assign(fields,d.fields);template=d.template;view=Math.max(0,Math.min(d.view||0,views.length-1))}else{views[0].visible.push('goal','progress');views[1].visible.push('goal','progress')}}catch{}
// The planning date changes at 07:00 Moscow time. Actual calendar dates still
// change at midnight; rolling the plan forward never changes the stored deadline.
const todayDate=()=>moscowDayFormat.format(new Date(Date.now()-7*60*60*1000));
const initialTabOrder=()=>['goals',...views.map((_,i)=>'v'+i)];
let orderedTabs=initialTabOrder(),screen=mode,goalBucket='active',boardOrigin='0';
let highlightedTask=mode==='deeds'&&Number.isSafeInteger(targetTask)&&targetTask>0?targetTask:null;
let revealedTask=false,kanbanHistory,linkBoard=null;
let taskBaseline=new Map(), editorDraft=null;
const clone=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
function normalizeTask(t){
 if(t.planned===undefined)t.planned=t.today?todayDate():'';
 t.today=t.planned===todayDate();
 return t;
}
tasks.forEach(normalizeTask);
const readStored=()=>{try{return JSON.parse(pilotStorage.getItem(storageKey)||'null')}catch{return null}};
const archive=readStored();kanbanHistory=archive?.kanbanHistory===true?true:archive?.kanbanHistory===false?false:undefined;if(Array.isArray(archive?.tabOrder)){const valid=initialTabOrder();orderedTabs=[...new Set(archive.tabOrder.filter(x=>valid.includes(x)))];valid.forEach(x=>{if(!orderedTabs.includes(x))orderedTabs.push(x)})}

function readLatestTasks(){return (readStored()?.tasks||[]).map(normalizeTask)}
function liveTask(id){return readLatestTasks().find(t=>t.id===id)||byId(id)}
function nextId(){const a=crypto.getRandomValues(new Uint32Array(2));return (a[0]&0xffff)*4294967296+a[1]}
function trackBase(){taskBaseline=new Map(tasks.map(t=>[t.id,clone(t)]))}
trackBase();
function absorb(arr){for(const x of arr){const t=byId(x.id);if(t){Object.keys(t).filter(k=>!(k in x)).forEach(k=>delete t[k]);Object.assign(t,x)}else tasks.push(x)}}
function persist(){
 try{
  const side=readStored(),latest=(side?.tasks||[]).map(normalizeTask);
  const remote=new Map(latest.map(x=>[x.id,x]));
  for(const t of tasks){const base=taskBaseline.get(t.id),there=remote.get(t.id);if(!base||!there){remote.set(t.id,normalizeTask(clone(t)));continue}
    const mix={...there};for(const k of new Set([...Object.keys(t),...Object.keys(base)]))if(!same(t[k],base[k])){if(t[k]===undefined)delete mix[k];else mix[k]=t[k]}
    remote.set(t.id,normalizeTask(mix));
  }
  absorb([...remote.values()]);trackBase();
  const data=JSON.stringify({tasks,views,fields,goals,template,view,tabOrder:orderedTabs,navOptions,goalStepsClosed:[...goalStepsClosed],dashVisible,dashCompact,dashTodayMode,dashStepsClosed:[...dashStepsClosed],dashFinishedOpen:completedOpen,kanbanHistory});
  if(data!==pilotStorage.getItem(storageKey))pilotStorage.setItem(storageKey,data);
 }catch{}
}
window.addEventListener('storage',e=>{if(e.key!==storageKey||!e.newValue)return;const d=readStored();if(!d?.tasks)return;absorb(d.tasks.map(normalizeTask));trackBase();if(Array.isArray(d.views)){views=d.views;view=Math.max(0,Math.min(view,views.length-1))}
 if(d.fields&&typeof d.fields==='object'){Object.keys(fields).filter(k=>!(k in d.fields)).forEach(k=>delete fields[k]);Object.assign(fields,d.fields)}
 if(Array.isArray(d.goals))goals.splice(0,goals.length,...d.goals);
 if(d.template)template=d.template;if(Array.isArray(d.tabOrder))orderedTabs=d.tabOrder;
 navOptions=d.navOptions??{};dashVisible=d.dashVisible??dashVisible;dashCompact=d.dashCompact??dashCompact;
 if(Object.hasOwn(dashStepModes,d.dashTodayMode))dashTodayMode=d.dashTodayMode;
 completedOpen=d.dashFinishedOpen!==false;
 kanbanHistory=d.kanbanHistory;
 if(Array.isArray(d.dashStepsClosed)){dashStepsClosed.clear();d.dashStepsClosed.forEach(id=>dashStepsClosed.add(id))}
 if(Array.isArray(d.goalStepsClosed)){goalStepsClosed.clear();d.goalStepsClosed.forEach(id=>goalStepsClosed.add(id))}
 render(false)});
function materialize(id){const l=liveTask(id);if(l){absorb([clone(l)]);taskBaseline.set(id,clone(l))}return byId(id)}
const calendarLink=value=>typeof value==='string'&&/^https:\\/\\/calendar\\.google\\.com\\//.test(value)?value:'';
function calendarCardId(value){
 // The ordinary task generator uses at most 48 bits. Reserve a separate range
 // for calendar events so two windows derive the same card id for the same event.
 let a=2166136261,b=1376312589;
 for(let i=0;i<value.length;i++){
  const c=value.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,1597334677);
 }
 return 2**48+(a&0x7ffff)*2**32+(b>>>0);
}
function reportCalendarTasks(){
 parent.postMessage({type:'deeds:calendar-state',tasks:tasks.filter(t=>t.calendarEventId).map(t=>({
  eventId:t.calendarEventId,planned:!t.archived&&t.status!==canceledStatus&&t.planned===todayDate(),done:t.status===3,inactive:t.archived?'archived':t.status===canceledStatus?'canceled':''
 }))},'*');
}
if(mode==='dashboard')addEventListener('message',e=>{
 if(e.source!==parent||e.data?.type!=='deeds:calendar-event')return;
 const event=e.data.event;
 if(!event||typeof event.id!=='string'||!event.id||event.id.length>1024||
    typeof event.title!=='string'||!event.title.trim())return;
 const id=calendarCardId(event.id);
 const old=(readLatestTasks().find(t=>t.calendarEventId===event.id)||tasks.find(t=>t.calendarEventId===event.id));
 if(old){
  const task=materialize(old.id);
  if(isActive(task)&&task.planned!==todayDate())setPlan(task,true);
  else taskDetails(task);
  return;
 }
 if(byId(id)||readLatestTasks().some(t=>t.id===id)){say('Не удалось связать событие с задачей');return}
 tasks.push({id,title:event.title.trim().slice(0,240),status:1,tag:'',due:'',priority:'',parent:0,
  planned:todayDate(),today:true,created:relDate(),notes:'',steps:[],calendarEventId:event.id,
  calendarTime:typeof event.time==='string'?event.time.slice(0,80):'',calendarUrl:calendarLink(event.url)});
 persist();render(false);say('Событие добавлено в план и на доску');
});
function setPlan(t,v){if(v&&!isActive(t))return;t.planned=v?todayDate():'';t.today=!!v;persist();render(false);say(v?'В плане на сегодня. Статус и срок не изменились.':'Убрано из плана. Задача осталась на доске.')}
function updateDone(t,before){if(t.status===3&&before!==3)t.completed=todayDate();else if(t.status!==3)t.completed=''}
function fieldValue(k,t){return k==='today'?t.planned===todayDate():fields[k]?.type==='boolean'?!!t[k]:k==='goal'?+t[k]||0:(t[k]??'')}
function applyEdit(id,patch,base){const latest=liveTask(id);if(!latest)return;
 const conflicts=Object.keys(patch).filter(k=>!same(fieldValue(k,latest),fieldValue(k,base))&&!same(fieldValue(k,latest),patch[k]));
 if(conflicts.length){const rows=conflicts.map(k=>'<fieldset><legend>'+esc(k==='title'?'Название':k==='notes'?'Заметка':fields[k]?.name||k)+'</legend>'+
  '<label class="version"><input type="radio" name="keep_'+k+'" value="live" checked><span><b>Сохранённая версия</b><br>'+esc(pretty(k,fieldValue(k,latest)))+'</span></label>'+
  '<label class="version"><input type="radio" name="keep_'+k+'" value="mine"><span><b>Моя правка</b><br>'+esc(pretty(k,patch[k]))+'</span></label></fieldset>').join('');
  show('Есть две версии','Пока карточка была открыта, эти поля изменились. Выбери, что сохранить.',rows,'Сохранить выбор',d=>{
    const chosen={...patch};conflicts.forEach(k=>{if(d.get('keep_'+k)==='live')delete chosen[k]});return applyEdit(id,chosen,latest);
  });return false
 }
 const t=materialize(id), out={...patch};
 if('today'in out){if(out.today&&!isActive(t))return false;out.planned=out.today?todayDate():''}
 if('status'in out){const status=out.status;delete out.status;if(status!==t.status)return statusMove(t,status,out)}
 Object.assign(t,out);persist();say('Задача обновлена');
}
function pretty(k,v){if(k==='status')return S[v];if(k==='goal')return goals.find(g=>g.id===v)?.title||'Без цели';return typeof v==='boolean'?(v?'Да':'Нет'):v||'Пусто'}
function growNote(el){el.style.height='auto';el.style.height=Math.max(86,el.scrollHeight+2)+'px'}
function collectDraft(){if(!editorDraft||!panel.open)return null;const form=panel.querySelector('form');if(!form?.elements.title)return null;const d=new FormData(form),out={};for(const k of editorDraft.keys){const v=k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'||k==='status'?+d.get(k):d.get(k);if(!same(v,fieldValue(k,editorDraft.base)))out[k]=v}return {out,base:editorDraft.base}}
function restoreDraft(t,draft){task(t,draft)}

const navIcons={
 target:['Цель','<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="3.5"/><circle cx="10" cy="10" r=".7" fill="currentColor"/>'],
 board:['Канбан','<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M8 4v12m4-12v12"/>'],
 table:['Таблица','<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14M3 12h14M9 4v12"/>'],
 today:['Календарь','<rect x="3" y="5" width="14" height="12" rx="2"/><path d="M6.5 3.2v4m7-4v4M3 9h14m-9 4 1.4 1.4 3-3"/>'],
 filter:['Фильтр','<path d="M3 5h14l-5.8 6.4v4.1l-2.4 1.3v-5.4Z"/>'],
 sort:['Сортировка','<path d="M6 4v12M3.3 13.3 6 16l2.7-2.7M13 5h4m-4 4h3m-3 4h2"/>'],
 group:['Группы','<rect x="3" y="4" width="6" height="4" rx="1"/><rect x="11" y="12" width="6" height="4" rx="1"/><path d="M6 8v6h5m5-9h-4"/>'],
 fields:['Поля','<path d="M4 5h12m-12 5h12m-12 5h12"/><circle cx="7" cy="5" r="1.5" fill="var(--nav-knob,#f4f6f2)"/><circle cx="13" cy="10" r="1.5" fill="var(--nav-knob,#f4f6f2)"/><circle cx="9" cy="15" r="1.5" fill="var(--nav-knob,#f4f6f2)"/>'],
 folder:['Папка','<path d="M3 6h6l1.5 1.6H16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>'],
 star:['Звезда','<path d="m10 3 2.2 4.5 5 .7-3.6 3.6.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.6 5-.7z"/>'],
 pin:['Закладка','<path d="M6 3h8v14l-4-3-4 3z"/>'],
 clock:['Часы','<circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>'],
 eye:['Видимость колонок','<path d="M2 10s2.9-5 8-5 8 5 8 5-2.9 5-8 5-8-5-8-5Z"/><circle cx="10" cy="10" r="2.15"/>'],
 plus:['Плюс','<path d="M4 10h12m-6-6v12"/>'],
 edit:['Редактировать','<path d="m3.5 13.8-1 3.7 3.7-1 9.5-9.5-2.7-2.7-9.5 9.5zm8.3-8.3 2.7 2.7M13 4.3l1.5-1.5 2.7 2.7L15.7 7"/>'],
 order:['Порядок','<path d="M6 16V4M3.5 6.5 6 4l2.5 2.5M14 4v12m-2.5-2.5L14 16l2.5-2.5"/>']
};
const navTools={filter:'Фильтр',sort:'Сортировка',group:'Группы',fields:'Поля вида'};
let navOptions=archive?.navOptions??{};
function navIcon(k){return '<svg class="nav-glyph" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(navIcons[k]||navIcons.fields)[1]+'</svg>'}
function navMeta(k){
 const v=k[0]==='v'?views[+k.slice(1)]:null;
 const base=k==='goals'?['Цели','target']:v?[v.name,v.today?'today':v.layout==='board'?'board':'table']:[navTools[k]||'',k];
 return {name:navOptions[k]?.name||base[0],icon:navOptions[k]?.icon||base[1],defaultIcon:base[1]};
}
function navButton(key,action,id,pressed,on=false,withText=false){
 const meta=navMeta(key);
 return '<button type="button" class="chip nav-icon-button '+(on?'nav-has-setting':'')+'" data-nav-edit="'+key+'" data-act="'+action+'" '+(id==null?'':'data-id="'+id+'" ')+'aria-label="'+esc(meta.name)+'" title="'+esc(meta.name)+'" '+(pressed==null?'':'aria-pressed="'+pressed+'"')+' >'+navIcon(meta.icon)+(withText?'<span>'+esc(meta.name)+'</span>':'')+'</button>';
}
function tabMarkup(){const live=initialTabOrder();orderedTabs=orderedTabs.filter(k=>live.includes(k));live.forEach(k=>{if(!orderedTabs.includes(k))orderedTabs.push(k)});
 return orderedTabs.map(k=>k==='goals'?navButton(k,'goals',null,goalsMode):navButton(k,'view',+k.slice(1),!goalsMode&&view===+k.slice(1))).join('');
}
function viewMenuButton(action,icon,label){
 return '<button type="button" class="chip nav-icon-button" data-act="'+action+'">'+navIcon(icon)+'<span>'+label+'</span></button>';
}
function setViewOptions(open,restoreFocus=false){
 $('#view-options').hidden=!open;
 $('#view-more').setAttribute('aria-expanded',String(open));
 if(restoreFocus)$('#view-more').focus({preventScroll:true});
}
function setColumnOptions(open,restoreFocus=false){
 $('#column-options').hidden=!open;
 $('#column-eye').setAttribute('aria-expanded',String(open));
 if(open){setViewOptions(false);renderColumnOptions()}
 if(restoreFocus)$('#column-eye').focus({preventScroll:true});
}
document.addEventListener('pointerdown',e=>{
 if(!$('#view-options').hidden&&!e.target.closest('#view-more,#view-options'))setViewOptions(false);
 if(!$('#column-options').hidden&&!e.target.closest('#column-eye,#column-options'))setColumnOptions(false);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!$('#column-options').hidden){e.preventDefault();setColumnOptions(false,true)}
 else if(!$('#view-options').hidden){e.preventDefault();setViewOptions(false,true)}
});
$('#column-options').addEventListener('change',e=>{
 const key=e.target.dataset.laneKey;
 if(key===undefined)return;
 const v=vs();
 v.laneVisibility={...v.laneVisibility,[key]:e.target.checked};
 highlightedTask=null;
 if(!linkBoard)persist();renderBoard(v);
});
function editNav(k){
 const meta=navMeta(k);if(!meta.name)return;
 if(!$('#view-options').hidden)setViewOptions(false,true);
 show('Настроить иконку','Название видно в подсказке. Действие кнопки не меняется.',
 field('Название',inputs('navName',meta.name,'text','required maxlength="28"'))+
 '<fieldset class="nav-choice-set"><legend>Иконка</legend><div class="nav-choice-grid">'+Object.entries(navIcons).filter(([id])=>!['plus','order'].includes(id)).map(([id,[label]])=>'<label class="nav-choice" title="'+label+'"><input type="radio" name="navIcon" value="'+id+'" '+(meta.icon===id?'checked':'')+'><span aria-hidden="true">'+navIcon(id)+'</span><span class="sr-only">'+label+'</span></label>').join('')+'</div></fieldset>',
 'Готово',d=>{const name=d.get('navName').trim();if(!name){say('Введи название');return false}if(k[0]==='v'){views[+k.slice(1)].name=name;navOptions[k]={icon:d.get('navIcon')||meta.defaultIcon}}else navOptions[k]={name,icon:d.get('navIcon')||meta.defaultIcon};persist()});
}
let navHold=null,navSuppress=null;
function clearNavHold(){if(navHold){clearTimeout(navHold.timer);navHold=null}}
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-nav-edit]');if(!b||e.button!==0)return;
 clearNavHold();
 const g={id:e.pointerId,x:e.clientX,y:e.clientY,key:b.dataset.navEdit};
 navHold=g;g.timer=setTimeout(()=>{if(navHold!==g)return;navSuppress={key:g.key,until:Date.now()+1000};editNav(g.key);clearNavHold()},520);
});
document.addEventListener('pointermove',e=>{if(navHold&&e.pointerId===navHold.id&&Math.hypot(e.clientX-navHold.x,e.clientY-navHold.y)>8)clearNavHold()});
document.addEventListener('pointerup',clearNavHold);document.addEventListener('pointercancel',clearNavHold);
document.addEventListener('contextmenu',e=>{const b=e.target.closest('[data-nav-edit]');if(!b)return;e.preventDefault();clearNavHold();const key=b.dataset.navEdit;if(navSuppress?.key===key&&navSuppress.until>Date.now())return;editNav(key)});
document.addEventListener('keydown',e=>{const b=e.target.closest('[data-nav-edit]');if(b&&(e.key==='ContextMenu'||e.shiftKey&&e.key==='F10')){e.preventDefault();editNav(b.dataset.navEdit)}});
let laneDrafts=[];
function laneMarkup(name,arr,status,v,index){
 if(status==='archive')return '<section class="lane lane-archive" data-lane="" data-history-lane="archive"><div class="lanehead">'+esc(name)+' <span class="n">'+arr.length+'</span></div>'+arr.map(t=>cardMarkup(t,v)).join('')+'</section>';
 const k=v.group,start={tag:v.filter||''};
 if(status!=null)start.status=status;
 else if(k&&k!=='status'&&['tag','due','priority','goal','today',...Object.keys(fields).filter(f=>f.startsWith('custom'))].includes(k)&&arr.length){const value=arr[0][k];if(value!==undefined)start[k]=value}
 laneDrafts[index]={...start,_lane:name};
 const button='<button type="button" class="lane-plus" data-act="lanenew" data-id="'+index+'" title="Добавить в «'+esc(name)+'»" aria-label="Добавить в «'+esc(name)+'»">'+navIcon('plus')+'</button>';
 return '<section class="lane" data-lane="'+(status??'')+'"><div class="lanehead"><i class="dot tone'+status+'"></i>'+esc(name)+' <span class="n">'+arr.length+'</span>'+button+'</div>'+arr.map(t=>cardMarkup(t,v)).join('')+'<button type="button" class="laneadd" data-act="lanenew" data-id="'+index+'" aria-label="Добавить задачу в «'+esc(name)+'»">＋ Добавить задачу</button></section>';
}
function tabOrderDialog(order=[...orderedTabs]){show('Порядок вкладок','Выбери порядок для экрана «Дела».',order.map((k,i)=>'<div class="order-row"><span>'+esc(navMeta(k).name)+'</span><button type="button" class="mini" data-tab-index="'+i+'" data-dir="-1" aria-label="Выше" '+(!i?'disabled':'')+'>↑</button><button type="button" class="mini" data-tab-index="'+i+'" data-dir="1" aria-label="Ниже" '+(i===order.length-1?'disabled':'')+'>↓</button></div>').join(''),'Сохранить',()=>{orderedTabs=order;persist()});
 panel.querySelectorAll('[data-tab-index]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tabIndex,j=i+ +b.dataset.dir;[order[i],order[j]]=[order[j],order[i]];tabOrderDialog(order)})}


const dashOpen=new Set(),dashStepsClosed=new Set(Array.isArray(archive?.dashStepsClosed)?archive.dashStepsClosed:[]);
let completedOpen=archive?.dashFinishedOpen!==false;
const dashboardFields=['status','tag','due','priority','goal','progress','notes'];
const dashFieldKeys=()=>[...dashboardFields,'created','today',...Object.keys(fields).filter(k=>k.startsWith('custom'))];
let dashVisible=(Array.isArray(archive?.dashVisible)?archive.dashVisible:dashboardFields).filter(k=>dashFieldKeys().includes(k));
let dashCompact=(Array.isArray(archive?.dashCompact)?archive.dashCompact:['tag','due','progress']).filter(k=>dashFieldKeys().includes(k));

const dashName=k=>fields[k]?.name||(k==='notes'?'Заметка':k);

const dashStepModes={count:'Счётчик',bar:'Шкала',ring:'Кольцо'};
const dashSampleMode=()=> 'count';
let dashTodayMode=Object.hasOwn(dashStepModes,archive?.dashTodayMode)?archive.dashTodayMode:'count';
function dashIndicator(mode,done,count,expanded=false){
 const pct=count?Math.round(done/count*100):0;
 return '<span class="dash-progress-display" data-progress-mode="'+mode+'" data-progress-percent="'+pct+'" aria-hidden="true">'+
 (mode==='ring'?'<i class="dash-mini-ring" style="--fill:'+pct+'%"></i>':mode==='bar'?'<progress class="dash-step-progress dash-tinybar" tabindex="-1" value="'+done+'" max="'+Math.max(1,count)+'"></progress>':expanded?'':glyph('progress'))+
 '<span>'+(mode==='count'?done+' из '+count:pct+'%')+'</span></span>';
}
function dashChip(k,t){
 const f=fields[k],raw=get(t,k),value=k==='today'?t.planned===todayDate():(f?.type==='boolean'?!!t[k]:raw);
 if(f?.type!=='boolean'&&value===''||k==='today'&&!value)return '';
 const str=k==='notes'?String(value).trim().replace(/\\s+/g,' '):k==='progress'?doneCount(t)+' из '+steps(t).length:f?.type==='date'?fmt(value):f?.type==='boolean'?(value?'Да':'Нет'):value;
 if(!str&&str!==0)return '';
 const val=String(str), body=(k==='status'?'<i class="dot tone'+t.status+'"></i>':glyph(k))+'<span>'+esc(val.length>95?val.slice(0,92)+'…':val)+'</span>';
 const cls='dash-prop-chip dash-prop-'+k+(k==='due'&&t.due<relDate()&&t.status!==3?' dash-prop-late':'');
 if(k==='created')return '<span class="'+cls+'" title="Создано">'+body+'</span>';
 return '<button class="'+cls+'" type="button" data-act="'+(k==='progress'?'dashsteps':'dashprop')+'" data-key="'+k+'" data-id="'+t.id+'" aria-label="'+esc(dashName(k)+': '+val)+'" title="'+esc(dashName(k))+'">'+body+'</button>';
}
function dashChips(keys,t){return keys.filter(k=>dashFieldKeys().includes(k)).map(k=>dashChip(k,t)).join('')}

function dashStepBox(t,{independent=false}={}){
 const count=steps(t).length,done=doneCount(t);
 return '<section class="dash-steps-box '+(independent?'dash-steps-only':'')+'" id="dash-steps-'+t.id+'" aria-label="Шаги задачи"><div class="dash-steps-head"><h3>'+glyph('progress')+' Шаги</h3><span>'+done+' из '+count+'</span></div>'+
 (count?'<progress class="dash-step-progress" aria-label="Выполнено шагов" value="'+done+'" max="'+count+'"></progress>'+stepList(t,'dashboard'):'<p class="dash-dim">Пока нет шагов</p>')+
 '<button type="button" class="dash-step-add" data-act="dashaddstep" data-id="'+t.id+'">＋ Добавить шаг</button></section>';
}
function dashStepsToggle(t,planned,open){
 const count=steps(t).length;if(!count)return '';
 const mode=planned?dashTodayMode:dashSampleMode(t),done=doneCount(t);
 return '<button class="dash-prop-chip dash-prop-progress dash-steps-toggle" type="button" data-act="dashsteps" data-id="'+t.id+'" aria-expanded="'+open+'" aria-controls="dash-steps-'+t.id+'" title="'+(open?'Скрыть шаги':'Показать только шаги')+'" aria-label="'+(open?'Скрыть шаги: ':'Показать шаги: ')+esc(t.title)+' ('+done+' из '+count+')">'+
 '<span class="dash-steps-label">Шаги</span>'+dashIndicator(mode,done,count)+'<span class="dash-steps-chevron" aria-hidden="true"></span></button>';
}
function dashTask(t,kind,reason=''){
 const planned=kind==='plan'||kind==='done',closed=t.status===3,open=dashOpen.has(t.id),label=esc(t.title),onlySteps=!dashStepsClosed.has(t.id)&&steps(t).length>0;
 const shown=open?dashVisible:dashCompact;
 const chips=dashChips(shown.filter(k=>k!=='progress'&&k!=='notes'),t);
 const note=shown.includes('notes')?dashChip('notes',t):'',noteRow=note?'<div class="dash-bottom-note">'+note+'</div>':'';
 const stepToggle=open?'':dashStepsToggle(t,planned,onlySteps);
 return '<article class="dash-card '+(closed?'is-done':'')+'" data-dash-card="'+t.id+'"><div class="dash-task-head">'+
 (planned?'<label class="dash-check"><input type="checkbox" data-dash-done="'+t.id+'" aria-label="Выполнено: '+label+'" '+(closed?'checked':'')+'></label>':'')+
 '<button class="dash-task-title" type="button" aria-expanded="'+open+'" aria-controls="dash-body-'+t.id+'" data-act="dashexpand" data-id="'+t.id+'"><span>'+label+'</span><span class="dash-chevron" aria-hidden="true">'+(open?'⌃':'⌄')+'</span></button>'+
 (open?'<button type="button" class="dash-title-edit" data-act="dashtitle" data-id="'+t.id+'" aria-label="Изменить название дела" title="Изменить название дела">'+navIcon('edit')+'</button>':'')+
 (reason?'<span class="dash-reason '+(reason==='Просрочено'?'':'due-today')+'">'+esc(reason)+'</span>':'')+
 (!planned?'<button class="dash-quick" type="button" data-act="plan" data-id="'+t.id+'" aria-label="На сегодня: '+label+'">＋ На сегодня</button>':'')+'</div>'+
 (open?'<div class="dash-card-body" id="dash-body-'+t.id+'">'+(chips?'<div class="dash-chips">'+chips+'</div>':'')+
 (steps(t).length||dashVisible.includes('progress')?dashStepBox(t):'')+
 '<div class="dash-edit-actions"><button class="tool" type="button" data-act="task" data-id="'+t.id+'">Все поля</button>'+
 '<button class="tool" type="button" data-act="showkanban" data-id="'+t.id+'">Показать канбан</button>'+
 (kind==='plan'?'<button class="tool" type="button" data-act="unplan" data-id="'+t.id+'">Убрать из плана</button>':'')+'</div>'+noteRow+'</div>':
 (chips||stepToggle?'<div class="dash-chips dash-chips-compact '+(planned?'dash-chips-indent':'')+'">'+chips+stepToggle+'</div>':'')+
 '<div hidden id="dash-body-'+t.id+'"></div>'+
 (onlySteps?dashStepBox(t,{independent:true}):stepToggle?'<div hidden id="dash-steps-'+t.id+'"></div>':'')+noteRow)+'</article>';
}
function dashSettings(){
 const keys=dashFieldKeys().filter(k=>k!=='progress');
 const groups=[['compact','Свёрнутая карточка',dashCompact],['expanded','Развёрнутая карточка',dashVisible]];
 const editMode='<fieldset class="dash-field-group dash-mode-group"><legend>Прогресс шагов в «Дела на сегодня»</legend><p class="dash-dim">Один вид для всех свёрнутых карточек, включая выполненные.</p>'+
 Object.entries(dashStepModes).map(([v,n])=>'<label class="dash-mode-option"><input type="radio" name="dash_today_mode" value="'+v+'" '+(v===dashTodayMode?'checked':'')+'><span>'+n+'</span>'+dashIndicator(v,2,3)+'</label>').join('')+'</fieldset>';
 show('Поля карточек дашборда','Изменения сохраняются сразу.',editMode+groups.map(([mode,title,selected])=>'<fieldset class="dash-field-group"><legend>'+title+'</legend>'+keys.map(k=>check(mode+'_'+k,dashName(k),selected.includes(k))).join('')+'</fieldset>').join(''),'Готово',()=>{});
 panel.querySelector('.cancel').hidden=true;
 const form=panel.querySelector('form');
 form.addEventListener('change',()=>{
  const d=new FormData(form);
  dashTodayMode=d.get('dash_today_mode')||'count';
  dashCompact=keys.filter(k=>d.has('compact_'+k));
  dashVisible=['progress',...keys.filter(k=>d.has('expanded_'+k))];
  persist();render(false);
 });
}
function dashEditProp(id,k){
 const t=materialize(id);if(!t||!dashFieldKeys().includes(k)||['progress','created'].includes(k))return;
 const base=clone(t),cur=fieldValue(k,t),f=fields[k];
 const choices=k==='status'?S.map((n,i)=>[i,n]):k==='tag'?[...tagOptions(),['','Без тега']]:k==='priority'?[...['Высокий','Средний','Низкий'].map(n=>[n,n]),['','Без приоритета']]:k==='goal'?[...goals.map(g=>[g.id,g.title]),[0,'Без цели']]:k==='today'||f?.type==='boolean'?[[true,'Да'],[false,'Нет']]:null;
 function commit(v){
  if(!same(v,cur)&&applyEdit(id,{[k]:v},base)===false)return false;
  return true;
 }
 if(choices){
  show(dashName(k),'',choices.map(([v,n],i)=>'<button class="dash-value-choice" type="button" data-value-index="'+i+'" aria-pressed="'+same(v,cur)+'"><span>'+esc(n)+'</span>'+(same(v,cur)?'<span aria-hidden="true">✓</span>':'')+'</button>').join(''),'Готово',()=>{});
  panel.querySelector('.panelactions').hidden=true;
  panel.querySelectorAll('[data-value-index]').forEach(b=>b.onclick=()=>{if(commit(choices[+b.dataset.valueIndex][0])){if(panel.open)panel.close();render(false)}});
  return;
 }
 show(dashName(k),'',fieldInput(k,t),'Сохранить',d=>commit(d.get(k)));
}
function dashEditTitle(id){
 const t=materialize(id);if(!t)return;
 const base=clone(t);
 show('Название дела','',field('Название',inputs('title',t.title,'text','required maxlength="100"')),'Готово',d=>{
  const title=d.get('title').trim();
  if(!title){say('Введи название задачи');return false}
  if(title!==base.title&&applyEdit(id,{title},base)===false)return false;
 });
 panel.querySelector('[name=title]')?.focus({preventScroll:true});
}
function dashAddStep(id){
 const t=byId(id);if(!t)return;
 show('Новый шаг',t.title,field('Название',inputs('step','','text','required maxlength="100"')),'Добавить',d=>{
  const title=d.get('step').trim();if(!title){say('Введи название шага');return false}
  const latest=materialize(id);if(!latest)return;
  dashStepsClosed.delete(id);
  (latest.steps??=[]).push({id:nextId(),title,done:false});propagate(latest);persist();
 });
 panel.querySelector('[name=step]')?.focus({preventScroll:true});
}
function editStep(id,stepId,inDetails=false){
 const t=materialize(id),s=t&&steps(t).find(x=>x.id===stepId);
 if(!s)return;
 const baseTitle=s.title,detailsScroll=panel.querySelector('.panelbody')?.scrollTop||0;
 function backToDetails(){
  render(false);taskDetails(byId(id));
  panel.querySelector('.panelbody').scrollTop=detailsScroll;
  (panel.querySelector('[data-panel-act=editstep][data-step-id="'+stepId+'"]')||
    panel.querySelector('[data-panel-act=addstep]'))?.focus({preventScroll:true});
  return false;
 }
 function editorBack(action, showArrow=false){
  const close=panel.querySelector('.close');
  if(showArrow){close.textContent='‹';close.setAttribute('aria-label','Назад к карточке')}
  close.onclick=action;panel.querySelector('.cancel').onclick=action;
  panel.oncancel=e=>{e.preventDefault();action()};
 }
 function changed(error){
  error.textContent='Шаг уже изменён в другом окне. Вернись к списку шагов и открой его заново.';
  return false;
 }
 function openEditor(value=baseTitle){
  show('Редактировать шаг',t.title,field('Название',inputs('step',value,'text','required maxlength="100"'))+
    '<p class="step-edit-error" role="alert"></p><button type="button" class="tool danger" data-delete-step>Удалить шаг</button>','Готово',d=>{
    const title=d.get('step').trim(),error=panel.querySelector('.step-edit-error');
    if(!title){error.textContent='Введи название шага.';return false}
    const latest=materialize(id),step=latest&&steps(latest).find(x=>x.id===stepId);
    if(!step||step.title!==baseTitle&&step.title!==title)return changed(error);
    if(step.title!==title){step.title=title;persist();say('Название шага обновлено')}
    return inDetails?backToDetails():true;
  });
  const input=panel.querySelector('[name=step]');
  panel.querySelector('[data-delete-step]').onclick=()=>{
   const value=input.value;
   show('Удалить шаг?',baseTitle,'<p class="panelnote">Остальные шаги останутся. Прогресс пересчитается.</p><p class="step-edit-error" role="alert"></p>','Удалить',()=>{
    const latest=materialize(id),step=latest&&steps(latest).find(x=>x.id===stepId);
    if(!step||step.title!==baseTitle)return changed(panel.querySelector('.step-edit-error'));
    latest.steps=steps(latest).filter(x=>x.id!==stepId);
    propagate(latest);persist();say('Шаг удалён');
    return inDetails?backToDetails():true;
   });
   editorBack(()=>openEditor(value));
   panel.querySelector('.cancel').focus({preventScroll:true});
  };
  if(inDetails)editorBack(backToDetails,true);
  input.focus({preventScroll:true});
 }
 openEditor();
}
function dashboardMarkup(){
 const day=todayDate(),calendarDay=relDate(),active=tasks.filter(isActive),inDay=active.filter(t=>t.planned===day);
 const done=tasks.filter(t=>!t.archived&&t.status===3&&(t.completed?t.completed===day:t.planned===day)),planned=inDay.filter(t=>t.status!==3),total=done.length+planned.length,ratio=total?Math.round(done.length/total*100):0;
 const attention=active.filter(t=>t.planned!==day&&((t.due&&t.due<=calendarDay)||(t.planned&&t.planned<day))).sort((a,b)=>(a.due&&a.due<=calendarDay?a.due:'9999').localeCompare(b.due&&b.due<=calendarDay?b.due:'9999'));
 const rows=(arr,kind,empty)=>arr.length?'<div class="dash-card-list">'+arr.map(t=>dashTask(t,kind,kind==='attention'?(t.due&&t.due<calendarDay?'Просрочено':t.due===calendarDay?'Срок сегодня':'Не сделано в прошлый день'):'')).join('')+'</div>':'<p class="dash-dim">'+empty+'</p>';
 return '<div class="dashboard-main">'+
 '<section class="dash-section dash-meter" aria-labelledby="dash-meter-title"><div><h2 id="dash-meter-title">План на день</h2><p aria-live="polite">Выполнено <strong>'+done.length+' из '+total+'</strong></p></div><div class="dash-ring" style="--percent:'+ratio+'%" aria-hidden="true"><span>'+ratio+'%</span></div></section>'+
 '<section class="dash-section dash-today" aria-labelledby="main-plan-heading"><div class="dash-heading"><h2 id="main-plan-heading">Дела на сегодня <span class="pill">'+planned.length+'</span></h2><div class="dash-toolbar"><button class="tool" data-act="dashfields" title="Поля карточек дашборда" aria-label="Поля карточек дашборда">⚙</button><div class="dash-add-anchor"><button class="primary" type="button" data-act="addTodayMenu" title="Добавить дело на сегодня" aria-label="Добавить дело на сегодня" aria-expanded="false" aria-controls="dash-composer">'+navIcon('plus')+'</button></div></div></div>'+
 '<div id="dash-composer" class="dash-quick-form" hidden><form id="dash-quick-form" aria-label="Новое дело на сегодня"><label for="dash-quick-title">Название</label><input id="dash-quick-title" name="title" type="text" required maxlength="100" placeholder="Например, разобрать фото"><details class="dash-quick-options"><summary>Параметры <span>необязательно</span></summary><div id="dash-quick-properties" class="dash-quick-properties"></div></details><div class="dash-quick-actions"><button type="button" class="tool" data-act="cancelNewToday">Отмена</button><button type="submit" class="primary">Добавить на сегодня</button></div></form>'+
 '<div class="dash-inline-picker"><button type="button" class="tool" data-act="todayFromBoard" aria-label="Выбрать из канбана" aria-controls="dash-picker-content" aria-expanded="false">Выбрать из канбана</button><div id="dash-picker-content" hidden aria-label="Выбрать из канбана"></div></div></div>'+
 rows(planned,'plan','Пока нет дел на сегодня.')+
 (done.length?'<details class="dash-finished" id="finished-day" '+(completedOpen?'open':'')+'><summary>Выполнено · '+done.length+'</summary>'+rows(done,'done','')+'</details>':'')+'</section>'+
 '<section class="dash-section dash-attention" aria-labelledby="dash-attention-title"><div class="dash-heading"><div><h2 id="dash-attention-title">Требуют внимания <span class="pill">'+attention.length+'</span></h2><p class="summary">Вне плана: срок сегодня или уже прошёл, либо дело не закрыто в ранее запланированный день.</p></div></div>'+rows(attention,'attention','На сегодня ничего не требует внимания.')+'</section>'+
 '</div>';
}
function closeNewToday(){
 const composer=$('#dash-composer');
 if(!composer||composer.hidden)return;
 composer.hidden=true;$('#dash-quick-form').reset();
 const button=$('[data-act=todayFromBoard]'),picker=$('#dash-picker-content');
 button.setAttribute('aria-expanded','false');picker.hidden=true;picker.replaceChildren();picker.onDashPickerRefresh=null;
 const plus=$('[data-act=addTodayMenu]');
 plus.setAttribute('aria-expanded','false');plus.focus({preventScroll:true});
}
function newToday(){
 const form=$('#dash-quick-form'),input=$('#dash-quick-title'),composer=$('#dash-composer');
 if(!form||!input||!composer)return;
 if(!composer.hidden){closeNewToday();return}
 const options=form.querySelector('details');
 const properties=$('#dash-quick-properties');
 const keys=['tag','due','priority','goal',...Object.keys(fields).filter(k=>k.startsWith('custom')),'notes'];
 const activeStatuses=[0,1,2];
 properties.innerHTML=field('Статус',sel('status',activeStatuses.map(n=>[n,S[n]]),1))+
   keys.map(k=>fieldInput(k,{})).join('');
 options.open=false;
 composer.hidden=false;
 $('[data-act=addTodayMenu]').setAttribute('aria-expanded','true');
 input.focus({preventScroll:true});
 input.scrollIntoView({block:'nearest'});
 form.onsubmit=e=>{
  e.preventDefault();
  const title=input.value.trim();
  if(!title){input.setCustomValidity('Введи название задачи');input.reportValidity();return}
  const d=new FormData(form),requestedStatus=Number(d.get('status'));
  const props=Object.fromEntries(keys.map(k=>[k,k==='goal'?Number(d.get(k)):fields[k]?.type==='boolean'?d.has(k):String(d.get(k)||'').trim()]));
  tasks.push({...props,id:nextId(),title,status:activeStatuses.includes(requestedStatus)?requestedStatus:1,
    planned:todayDate(),today:true,parent:0,created:relDate(),steps:[]});
  closeNewToday();
  persist();render(false);say('Добавлено на сегодня');
  $('[data-act=addTodayMenu]')?.focus({preventScroll:true});
 };
 input.oninput=()=>input.setCustomValidity('');
 form.onreset=()=>{input.setCustomValidity('');options.open=false};
 form.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();closeNewToday()}};
}
function picker(){
 const box=$('#dash-picker-content'),toggle=$('[data-act=todayFromBoard]');
 if(!box||!toggle)return;
 if(!box.hidden){box.hidden=true;toggle.setAttribute('aria-expanded','false');return}
 if(!box.childElementCount){
  let stage=1;const chosen=new Set();
  box.innerHTML='<div class="dash-picker-tabs" role="group" aria-label="Колонки доски">'+[1,2,0,-1].map(n=>'<button type="button" class="chip" data-pick-stage="'+n+'" aria-pressed="'+(stage===n)+'">'+(n===-1?'Все открытые':esc(S[n]))+'</button>').join('')+'</div>'+
   field('Найти в выбранной колонке',inputs('q','','search','placeholder="Название задачи"'))+
   '<div id="pickrows"></div><p class="dash-dim" id="pickselected" aria-live="polite"></p><button class="primary" type="button" id="dash-pick-submit">Добавить выбранные</button>';
  const rows=box.querySelector('#pickrows'),query=box.querySelector('[name=q]'),submit=box.querySelector('#dash-pick-submit');
  const updateCount=()=>{box.querySelector('#pickselected').textContent=chosen.size?'Выбрано: '+chosen.size:'';submit.disabled=!chosen.size};
  const fill=()=>{
   const q=query.value.trim().toLocaleLowerCase('ru'),day=todayDate();
   box.querySelectorAll('[data-pick-stage]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.pickStage===stage)));
   rows.innerHTML=tasks.filter(t=>isActive(t)&&t.planned!==day&&(stage===-1||t.status===stage)&&t.title.toLocaleLowerCase('ru').includes(q)).map(t=>'<label class="pickrow"><input type="checkbox" value="'+t.id+'" '+(chosen.has(t.id)?'checked':'')+'><span>'+esc(t.title)+'<small>'+esc(S[t.status])+'</small></span></label>').join('')||'<p class="panelnote">В этой колонке нет подходящих задач вне плана.</p>';
   updateCount();
  };
  query.oninput=fill;box.querySelectorAll('[data-pick-stage]').forEach(b=>b.onclick=()=>{stage=+b.dataset.pickStage;fill()});
  rows.onchange=e=>{const id=+e.target.value;if(e.target.checked)chosen.add(id);else chosen.delete(id);updateCount()};
  submit.onclick=()=>{
   const day=todayDate();let changed=false;
   for(const id of chosen){const t=materialize(id);if(t&&isActive(t)&&t.planned!==day){t.planned=day;t.today=true;changed=true}}
   if(!changed){chosen.clear();fill();say('Выбранные дела уже в плане или недоступны');return}
   // A half-entered new task is independent of the picker.
   if($('#dash-quick-title').value.trim()){box.replaceChildren();box.hidden=true;box.onDashPickerRefresh=null;toggle.setAttribute('aria-expanded','false')}
   else closeNewToday();
   persist();render(false);say('Задачи добавлены в план');
  };
  box.onDashPickerRefresh=fill;
  fill();
 }else box.onDashPickerRefresh?.();
 box.hidden=false;toggle.setAttribute('aria-expanded','true');
}
function byId(id){return tasks.find(t=>t.id===id)}
function steps(t){return t.steps||[]}
function doneCount(t){return steps(t).filter(s=>s.done).length}
function propagate(t){const before=t.status;if(!steps(t).length||t.archived||t.status===canceledStatus)return;if(doneCount(t)===steps(t).length)t.status=3;else if(t.status===3)t.status=2;updateDone(t,before)}
function statusMove(t,status,other=null){if(!t)return;t=materialize(t.id);
 const commit=()=>{t=materialize(t.id);const before=t.status;if(other)Object.assign(t,other);t.status=status;if(status===canceledStatus){t.planned='';t.today=false;}updateDone(t,before);if(status===3)steps(t).forEach(s=>s.done=true);else if(status!==canceledStatus&&steps(t).length&&doneCount(t)===steps(t).length)steps(t).at(-1).done=false;persist();render();say('Задача перемещена: '+S[status])};
 if(status===3&&steps(t).some(s=>!s.done)){show('Завершить задачу?','Осталось шагов: '+(steps(t).length-doneCount(t))+'. Можно отметить их все и закрыть задачу или отменить перенос.','','Завершить шаги и задачу',commit);return false}
 if(status!==3&&status!==canceledStatus&&t.status===3&&steps(t).length){show('Вернуть задачу?','Чтобы открыть завершённую задачу, сниму галочку с последнего шага. Остальные отметки останутся.','','Вернуть задачу',commit);return false}
 commit();return true
}
function stepList(t,mode='board'){
 const detail=mode==='detail',dashboard=mode==='dashboard';
 const activeSteps=steps(t);
 return '<div class="step-list">'+activeSteps.map((s,i)=>{
  const change=detail?'data-panel-act="editstep" data-task="'+t.id+'" data-step-id="'+s.id+'"':
    'data-act="dashstepedit" data-id="'+t.id+'" data-key="'+s.id+'"';
  const edit=(detail||dashboard)?'<button type="button" class="dash-step-edit" '+change+' aria-label="Редактировать шаг: '+esc(s.title)+'" title="Редактировать шаг">'+navIcon('edit')+'</button>':'';
  const move=detail?'<button type="button" class="mini" data-panel-act="up" data-task="'+t.id+'" data-step-id="'+s.id+'" aria-label="Поднять шаг" '+(i===0?'disabled':'')+'>↑</button><button type="button" class="mini" data-panel-act="down" data-task="'+t.id+'" data-step-id="'+s.id+'" aria-label="Опустить шаг" '+(i===activeSteps.length-1?'disabled':'')+'>↓</button>':'';
  return '<div class="step-row" data-step="'+s.id+'" data-task="'+t.id+'" draggable="true"><label><input type="checkbox" data-task="'+t.id+'" data-toggle-step="'+s.id+'" '+(s.done?'checked':'')+'><span>'+esc(s.title)+'</span></label>'+edit+move+'</div>';
 }).join('')+(activeSteps.length?'':'<p class="panelnote">Пока нет шагов.</p>')+
  (detail?'<button type="button" class="tool" data-panel-act="addstep" data-task="'+t.id+'">＋ Добавить шаг</button>':'')+'</div>';
}


const goalStepsClosed=new Set(Array.isArray(archive?.goalStepsClosed)?archive.goalStepsClosed:[]);

function taskNotePreview(t){
 // Use as the last piece of card content, below its steps.
 const raw=String(t.notes??'').trim();
 return raw?'<span class="kanban-note-preview" data-property="notes">'+glyph('notes')+'<span class="kanban-note-preview-text">'+esc(raw.length>240?raw.slice(0,239)+'…':raw)+'</span></span>':'';
}

const boardStepMode=v=>Object.hasOwn(dashStepModes,v.boardProgress)?v.boardProgress:'count';
const boardStepsOpen=(v,id)=>!v.boardClosedSteps?.includes(id);
function cardMarkup(t,v){
 const buttons=kanbanFieldOrder(v).filter(k=>v.visible.includes(k)).map(k=>pill(t,k)).join(''),planned=t.planned===todayDate(),total=steps(t).length,hasProgress=v.boardShowSteps!==false&&total>0,expanded=hasProgress&&boardStepsOpen(v,t.id);
 const note=v.boardShowNotes!==false?taskNotePreview(t):'';
 const planLabel=planned?'Убрать из плана на сегодня':'В план на сегодня';
 const planIcon=!isActive(t)?'':'<button type="button" class="kanban-plan-icon '+(planned?'is-planned':'')+'" data-act="'+(planned?'unplan':'plan')+'" data-id="'+t.id+'" aria-pressed="'+planned+'" title="'+planLabel+'" aria-label="'+planLabel+'">'+glyph(planned?'today':'due')+'</button>';
 const stepToggle=hasProgress?'<button type="button" class="mini kanban-step-toggle" data-act="expandsteps" data-id="'+t.id+'" aria-expanded="'+expanded+'" aria-controls="kanban-steps-'+t.id+'" aria-label="'+(expanded?'Скрыть шаги: ':'Показать шаги: ')+esc(t.title)+' ('+doneCount(t)+' из '+total+')"><span>Шаги</span>'+dashIndicator(boardStepMode(v),doneCount(t),total,true)+'<span class="kanban-chevron" aria-hidden="true"></span></button>':'';
 return '<article class="card-shell" data-drag-task="'+t.id+'" '+(highlightedTask===t.id?'data-kanban-target="true" ':'')+(!t.archived&&v.group==='status'?'draggable="true"':'')+'><button type="button" class="card" data-act="task" data-id="'+t.id+'" '+(highlightedTask===t.id?'aria-current="true"':'')+'><span class="title">'+esc(t.title)+'</span>'+(buttons?'<span class="props">'+buttons+'</span>':'')+'</button>'+
 ((planIcon||stepToggle)?'<div class="cardbar">'+(stepToggle||'<span></span>')+'<div class="card-actions">'+planIcon+'</div></div>':'')+
 (hasProgress?'<div class="kanban-steps" id="kanban-steps-'+t.id+'" '+(expanded?'':'hidden')+'>'+(expanded?stepList(t):'')+'</div>':'')+
 (note?'<button type="button" class="task-note-preview-button" data-act="task" data-id="'+t.id+'" aria-label="Открыть задачу: '+esc(t.title)+'">'+note+'</button>':'')+'</article>';
}

function goalTaskMarkup(t){
 const count=steps(t).length,expanded=count>0&&!goalStepsClosed.has(t.id),note=taskNotePreview(t);
 const toggle=count?'<button type="button" class="mini kanban-step-toggle" data-act="goalsteps" data-id="'+t.id+'" aria-expanded="'+expanded+'" aria-controls="goal-steps-'+t.id+'" aria-label="'+(expanded?'Скрыть шаги: ':'Показать шаги: ')+esc(t.title)+' ('+doneCount(t)+' из '+count+')"><span>Шаги</span>'+dashIndicator('count',doneCount(t),count,true)+'<span class="kanban-chevron" aria-hidden="true"></span></button>':'';
 return '<article class="goal-task-card" data-goal-task="'+t.id+'"><button type="button" class="goal-task" data-act="task" data-id="'+t.id+'">'+(t.status===3?'✓ ':'○ ')+esc(t.title)+'<span class="props">'+['tag','due','priority'].map(k=>pill(t,k)).join('')+'</span></button>'+
 (toggle?'<div class="goal-step-action">'+toggle+'</div><div class="kanban-steps" id="goal-steps-'+t.id+'" '+(expanded?'':'hidden')+'>'+(expanded?stepList(t):'')+'</div>':'')+
 (note?'<button type="button" class="task-note-preview-button" data-act="task" data-id="'+t.id+'" aria-label="Открыть задачу: '+esc(t.title)+'">'+note+'</button>':'')+'</article>';
}
function goalMarkup(){
 const shown=goals.filter(g=>g.closed===(goalBucket==='closed'));if(!shown.length)return '<p class="empty">'+(goalBucket==='closed'?'Пока нет завершённых целей.':'Нет активных целей.')+'</p>';
 return '<div class="goal-grid">'+shown.map(g=>{const ts=tasks.filter(t=>!t.archived&&t.status!==canceledStatus&&t.goal===g.id);return '<section class="goal-card"><button class="rowopen viewtitle" data-act="opengoal" data-id="'+g.id+'">'+glyph('goal')+' '+esc(g.title)+'</button><p class="summary">'+ts.filter(t=>t.status===3).length+' из '+ts.length+' задач'+(g.closed?' · Завершена':' · Открыта')+'</p>'+ts.map(goalTaskMarkup).join('')+'<button class="laneadd" data-act="goalnewtask" data-id="'+g.id+'">＋ Задача к цели</button></section>'}).join('')+'</div>';
}
function fieldInput(k,t){const f=fields[k];if(k==='goal')return field(fields.goal.name,sel('goal',[[0,'Без цели'],...goals.map(g=>[g.id,g.title])],t.goal||0));
 if(k==='tag')return field(fields.tag.name,sel('tag',[['','Без тега'],...tagOptions()],t.tag));
 if(k==='priority')return field(fields.priority.name,sel('priority',[['','Без приоритета'],...['Высокий','Средний','Низкий'].map(n=>[n,n])],t.priority));
 if(k==='today'||f?.type==='boolean')return check(k,f?.name||'На сегодня',t[k]);
 if(k==='notes')return field('Заметка','<textarea name="notes" rows="3" placeholder="Добавь детали">'+esc(t[k])+'</textarea>');
 return field(f.name,inputs(k,t[k],f.type));
}
function templateForm(draft){const entries=[...baseFieldKeys,...Object.keys(fields).filter(k=>k.startsWith('custom'))];show('Шаблон новой задачи','Название всегда видно. Плюс над доской добавляет в бэклог, плюс в колонке добавляет в эту колонку.',
 entries.map(k=>check('vis_'+k,fields[k]?.name||'Заметка',template.visible.includes(k))).join('')+
 '<fieldset><legend>Значения по умолчанию</legend>'+entries.map(k=>fieldInput(k,template.values)).join('')+'</fieldset>','Сохранить шаблон',d=>{
 template.visible=entries.filter(k=>d.has('vis_'+k));template.values=Object.fromEntries(entries.map(k=>[k,k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'?+d.get(k):d.get(k)]));persist();say('Шаблон сохранён');if(draft){task(draft);return false}});if(draft)panel.querySelectorAll('.close,.cancel').forEach(b=>b.onclick=()=>task(draft));}

const taskValueName=k=>k==='title'?'Название':dashName(k);
function taskValueLabel(k,t){
 const val=get(t,k),f=fields[k];
 if(k==='created'||f?.type==='date')return fmt(t[k])||'Не указано';
 if(k==='today')return t.planned===todayDate()?'Да':'Нет';
 if(f?.type==='boolean')return t[k]?'Да':'Нет';
 return val===''?(k==='notes'?'Добавить заметку':'Не указано'):val;
}
function taskDetails(t){
 if(!t)return;t=materialize(t.id);editorDraft=null;
 const keys=['status',...baseFieldKeys.filter(k=>k!=='today'||isActive(t)),...Object.keys(fields).filter(k=>k.startsWith('custom')),'created'];
 const row=k=>{
  const label=esc(taskValueName(k)),raw=taskValueLabel(k,t),value=esc(raw),icon=k==='status'?'<i class="dot tone'+t.status+'"></i>':glyph(k);
  const body='<span class="task-value-label">'+icon+label+'</span><span class="task-value-text'+(raw==='Не указано'||raw==='Добавить заметку'?' is-empty':'')+'">'+value+'</span>';
  return k==='created'?'<div class="task-value-row task-value-readonly" data-task-field="'+k+'">'+body+'</div>':
  '<button class="task-value-row" type="button" data-panel-act="taskvalue" data-task="'+t.id+'" data-task-field="'+k+'">'+body+'<span aria-hidden="true" class="task-value-arrow">›</span></button>';
 };
 const calendarSource=t.calendarEventId?'<p class="panelnote">Из Google Календаря'+(t.calendarTime?' · '+esc(t.calendarTime):'')+
  (calendarLink(t.calendarUrl)?' · <a href="'+esc(t.calendarUrl)+'" target="_blank" rel="noopener noreferrer">Открыть событие ↗</a>':'')+'</p>':'';
 const notionSource=/^[a-f0-9]{32}$/i.test(t.notionId||'')?'<p class="panelnote"><a href="https://app.notion.com/p/'+t.notionId+'" target="_blank" rel="noopener noreferrer">Открыть исходник в Notion ↗</a>'+
  (t.sourceUrgency?' · Срочность: '+esc(t.sourceUrgency):'')+(t.sourceDeadline&&t.sourceDeadline.length>10?' · Исходный срок: '+esc(t.sourceDeadline):'')+'</p>':'';
 show(t.title,'',calendarSource+notionSource+'<button type="button" class="task-rename" data-panel-act="taskvalue" data-task="'+t.id+'" data-task-field="title">'+glyph('notes')+' Изменить название</button><div class="task-value-list">'+keys.filter(k=>k!=='notes').map(row).join('')+'</div><fieldset class="task-detail-steps"><legend>Шаги · '+doneCount(t)+' из '+steps(t).length+'</legend>'+stepList(t,'detail')+'</fieldset><div class="task-note-value">'+row('notes')+'</div><button type="button" class="tool history-card-action" data-panel-act="'+(t.archived?'restorehistory':'archivehistory')+'" data-task="'+t.id+'">'+(t.archived?'Вернуть из архива':'В архив')+'</button>','Готово',()=>{});
 panel.querySelector('form').classList.add('task-detail');
 panel.querySelector('.panelactions').hidden=true;
}
function taskValueChoices(k){
 return k==='status'?S.map((n,i)=>[i,n]):k==='tag'?[...tagOptions(),['','Без тега']]:k==='priority'?[...['Высокий','Средний','Низкий'].map(n=>[n,n]),['','Без приоритета']]:k==='goal'?[...goals.map(g=>[g.id,g.title]),[0,'Без цели']]:k==='today'||fields[k]?.type==='boolean'?[[true,'Да'],[false,'Нет']]:null;
}
function taskValueEditor(id,k){
 const t=materialize(id);if(!t||!['title','status',...baseFieldKeys,...Object.keys(fields).filter(k=>k.startsWith('custom'))].includes(k))return;
 let base=clone(t),cur=fieldValue(k,t);const options=taskValueChoices(k);
 const back=()=>taskDetails(byId(id));
 function set(v){
  if(same(v,cur))return true;
  if(applyEdit(id,{[k]:v},base)===false)return false;
  base=clone(materialize(id));cur=fieldValue(k,base);render(false);return true;
 }
 function controls(){
  panel.querySelector('.close').onclick=back;
  panel.querySelector('.close').textContent='‹';
  panel.querySelector('.close').setAttribute('aria-label','Назад к карточке');
  panel.querySelector('form').onsubmit=e=>{e.preventDefault();back()};
 }
 if(options){
  show(taskValueName(k),'',options.map(([v,n],i)=>'<button class="task-option" type="button" data-task-choice="'+i+'" aria-pressed="'+same(v,cur)+'"><span>'+esc(n)+'</span>'+(same(v,cur)?'<span aria-hidden="true">✓</span>':'')+'</button>').join(''),'Готово',()=>{});
  panel.querySelector('.panelactions').hidden=true;controls();
  panel.querySelectorAll('[data-task-choice]').forEach(btn=>btn.onclick=()=>{if(set(options[+btn.dataset.taskChoice][0]))back()});
  return;
 }
 const input=k==='title'?field('Название',inputs('title',t.title,'text','required maxlength="100"')):fieldInput(k,t);
 show(taskValueName(k),'Изменения сохраняются по мере ввода.',input,'Готово',()=>{});
 panel.querySelector('.cancel').hidden=true;controls();
 const el=panel.querySelector('[name="'+k+'"]');el.focus();if(k==='notes')growNote(el);
 const save=()=>{
  const v=k==='title'?el.value.trim():el.value;
  if(k==='title'&&!v||!el.validity.valid)return;
  set(v);
 };
 el.addEventListener('input',save);el.addEventListener('change',save);
}
let newTaskDraft={};
function task(t){if(!t)return;if(t.id){taskDetails(t);return}newTaskDraft={...t};
 const keys=[...baseFieldKeys,...Object.keys(fields).filter(k=>k.startsWith('custom'))],val={...template.values,...t};
 const fromGoal=!!t.goal,fromLane=!!t._lane,shown=keys.filter(k=>template.visible.includes(k));
 editorDraft=null;
 show('Новая задача',fromLane?'Колонка: «'+t._lane+'».':fromGoal?'Выбери статус или оставь задачу в бэклоге.':'Введите название и сохраните. Статус: «Бэклог».',
 field('Название',inputs('title',val.title,'text','required maxlength="100"'))+
 (fromGoal?field(fields.status.name,sel('status',S.map((n,i)=>[i,n]),val.status??0)):'')+
 '<button type="button" class="tool" data-panel-act="template" data-goal="'+(t.goal||0)+'">Редактировать шаблон</button>'+
 shown.map(k=>fieldInput(k,val)).join(''),
 (fromGoal||fromLane)?'Создать задачу':'Создать в бэклоге',d=>{
  let title=d.get('title').trim();if(!title){say('Введи название задачи');return false}
  const out={...template.values,...t,title};for(const k of shown)out[k]=k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'?+d.get(k):d.get(k);
  const status=fromGoal?+d.get('status'):(t.status??0);delete out._lane;
  tasks.push({...out,id:nextId(),status,planned:out.today&&status!==3&&status!==canceledStatus?todayDate():'',completed:status===3?todayDate():'',created:relDate(),steps:[]});persist();say(status===0?'Задача добавлена в бэклог':'Задача добавлена: '+S[status]);
 });}


function kanbanFieldOrder(v){
 const keys=Object.keys(fields).filter(k=>k!=='progress'&&k!=='notes');
 return [...new Set([...(v.boardFieldOrder||v.visible||[]),...keys])].filter(k=>keys.includes(k));
}
function moveKanbanField(key,to){
 const v=vs(),order=kanbanFieldOrder(v),from=order.indexOf(key);
 if(v.layout!=='board'||from===-1||to===from||to<0||to>=order.length)return;
 order.splice(from,1);order.splice(to,0,key);v.boardFieldOrder=order;
 const y=panel.scrollTop;persist();render(false);fieldPanel();panel.scrollTop=y;
 panel.querySelector('[data-board-grip="'+key+'"]')?.focus({preventScroll:true});
}
let boardFieldDrag=null;
function boardFieldDragTarget(y){
 const g=boardFieldDrag;if(!g||!g.active)return;
 const list=panel.querySelector('.board-fields-list');if(!list)return;
 const dlg=panel.getBoundingClientRect();
 if(y<dlg.top+38)panel.scrollTop-=8;
 if(y>dlg.bottom-38)panel.scrollTop+=8;
 const rows=Array.from(list.querySelectorAll('[data-board-row]')).filter(r=>r!==g.row);
 const edge=rows.find(r=>{const box=r.getBoundingClientRect();return y<box.top+box.height/2});
 rows.forEach(r=>r.classList.toggle('board-drop-before',r===edge));
 list.classList.toggle('board-drop-end',!edge);
 g.to=edge?rows.indexOf(edge):rows.length;
}
function stopBoardFieldDrag(){
 const g=boardFieldDrag;if(!g)return;
 boardFieldDrag=null;
 g.row.classList.remove('board-field-source');
 panel.querySelectorAll('.board-drop-before,.board-drop-end').forEach(x=>x.classList.remove('board-drop-before','board-drop-end'));
}
panel.addEventListener('pointerdown',e=>{
 const handle=e.target.closest('[data-board-grip]');if(!handle||e.button!==0)return;
 const row=handle.closest('[data-board-row]');
 boardFieldDrag={key:handle.dataset.boardGrip,pointer:e.pointerId,row,startY:e.clientY,active:false,to:-1};
 handle.setPointerCapture(e.pointerId);
});
panel.addEventListener('pointermove',e=>{
 const g=boardFieldDrag;if(!g||g.pointer!==e.pointerId)return;
 if(!g.active&&Math.abs(e.clientY-g.startY)<5)return;
 g.active=true;g.row.classList.add('board-field-source');boardFieldDragTarget(e.clientY);
});
panel.addEventListener('pointerup',e=>{
 const g=boardFieldDrag;if(!g||g.pointer!==e.pointerId)return;
 if(g.active)boardFieldDragTarget(e.clientY);
 stopBoardFieldDrag();
 if(g.active){e.preventDefault();moveKanbanField(g.key,g.to)}
});
panel.addEventListener('pointercancel',stopBoardFieldDrag);
panel.addEventListener('keydown',e=>{
 const handle=e.target.closest('[data-board-grip]');if(!handle||!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();const key=handle.dataset.boardGrip,from=kanbanFieldOrder(vs()).indexOf(key);
 moveKanbanField(key,from+(e.key==='ArrowUp'?-1:1));
});

function fieldPanel(){
 const v=vs(),board=v.layout==='board';
 const progressSettings=board?'<fieldset class="dash-field-group kanban-step-settings"><legend>Шаги на карточках</legend>'+
 check('boardShowSteps','Показывать шаги и прогресс',v.boardShowSteps!==false)+
 '<div class="kanban-step-options" '+(v.boardShowSteps===false?'hidden':'')+'><p class="panelnote">Вид прогресса для всей этой доски</p>'+
 Object.entries(dashStepModes).map(([k,n])=>'<label class="dash-mode-option"><input type="radio" name="boardProgress" value="'+k+'" '+(boardStepMode(v)===k?'checked':'')+'><span>'+n+'</span>'+dashIndicator(k,2,3,true)+'</label>').join('')+'</div></fieldset>':'';
 const rows=(board?kanbanFieldOrder(v).map(k=>[k,fields[k].name]):fopts()).map(([k,n])=>'<div class="property-row" data-field-key="'+k+'" '+(board?'data-board-row="'+k+'"':'')+'>'+
 (board?'<button type="button" class="board-field-grip" title="Перетащить поле" aria-label="Переместить поле: '+esc(n)+'" data-board-grip="'+k+'"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><circle cx="6" cy="3" r="1"/><circle cx="10" cy="3" r="1"/><circle cx="6" cy="8" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="6" cy="13" r="1"/><circle cx="10" cy="13" r="1"/></svg></button>':'')+
 (k==='status'?'<i class="dot"></i>':glyph(k))+check(k,n,v.visible.includes(k))+'<button type="button" class="mini" data-panel-act="editfield" data-field="'+k+'" aria-label="Настроить поле: '+esc(n)+'">⋯</button></div>').join('');
 if(board)v.boardFieldOrder=kanbanFieldOrder(v);
 show(board?'Поля карточек канбана':'Поля текущего вида',board?'Перетаскивай поля за точки слева. Порядок и галочки применяются сразу к этой доске. Заметка остаётся под шагами.':'Галочка сразу скрывает или показывает поле только в этом виде. Правый клик или ⋯ открывает настройки самого поля.',
 progressSettings+(board?'<div class="board-fields-list">'+rows+'</div><div class="property-row board-note-setting">'+glyph('notes')+check('boardShowNotes','Заметка',v.boardShowNotes!==false)+'<span class="board-note-pinned">Под шагами</span></div>':rows)+
 '<button type="button" class="tool field-add" data-panel-act="addfield">＋ Добавить поле</button>','Готово',()=>{});
 panel.querySelector('.cancel').hidden=true;
}
function editField(k){const f=fields[k],custom=k?.startsWith('custom'),fresh=!f;show(fresh?'Новое поле':'Настройки поля',
 fresh?'Новое поле можно заполнить в задаче и показать в любом представлении.':custom?'Название меняется во всех видах. Сменить тип можно, пока поле пустое.':'Системное поле можно переименовать и скрыть, но нельзя удалить.',
 field('Название',inputs('name',f?.name,'text','required maxlength="30"'))+
 (fresh||custom?field('Тип',sel('type',Object.entries(fieldTypes),f?.type||'text')):'')+
 (k!=='status'?field('Иконка',sel('icon',[['','По типу поля'],...Object.entries(icons).map(([id,[label]])=>[id,label])],f?.icon||'')):'')+
 (custom?'<button class="tool danger" type="button" data-panel-act="deletefield" data-field="'+k+'">Удалить поле</button>':''),
 'Сохранить',d=>{
 const n=d.get('name').trim();if(!n){say('Введи название поля');return false}
 if(Object.entries(fields).some(([id,item])=>id!==k&&item.name.toLowerCase()===n.toLowerCase())){say('Поле с таким названием уже есть');return false}
 const type=d.get('type')||f.type;
 if(custom&&type!==f.type&&[...tasks,template.values].some(t=>t[k]!==undefined&&t[k]!==null&&t[k]!==''&&t[k]!==false)){say('Сначала очисти значения поля');return false}
 if(fresh){
  // A field key is part of every card and view storing it. Never reuse an existing key.
  let id;do{id='custom'+nextId()}while(Object.hasOwn(fields,id));
  fields[id]={name:n,type,icon:d.get('icon')||''};vs().visible.push(id);
 }else fields[k]={name:n,type,icon:d.get('icon')||''};
 persist();render();fieldPanel();return false;
 });}
function deleteField(k){if(!k?.startsWith('custom')||!fields[k])return;show('Удалить «'+fields[k].name+'»?','Поле и его значения исчезнут из всех карточек и видов макета.','','Удалить',()=>{
 delete fields[k];tasks.forEach(t=>delete t[k]);views.forEach(v=>{v.visible=v.visible.filter(x=>x!==k);if(v.sort===k)v.sort='';if(v.group===k)v.group=''});template.visible=template.visible.filter(x=>x!==k);delete template.values[k];persist();render();fieldPanel();return false;
 });}
function editGoal(g){show(g?'Цель':'Новая цель','Цель закрывается вручную, независимо от прогресса задач.',
 field('Название',inputs('name',g?.title,'text','required maxlength="80"'))+check('closed','Цель завершена',g?.closed),
 'Сохранить',d=>{const title=d.get('name').trim();if(!title){say('Введи название цели');return false}if(g){const was=g.closed;Object.assign(g,{title,closed:d.has('closed')});if(was!==g.closed)say(g.closed?'Цель перемещена в «Завершённые»':'Цель вернулась в «Активные»')}else goals.push({id:nextId(),title,closed:d.has('closed')});persist()});}
function reorderStep(t,from,to){const draft=collectDraft(),a=steps(t);if(from<0||to<0||from===to||to>=a.length)return;const [s]=a.splice(from,1);a.splice(to,0,s);persist();if(panel.open)restoreDraft(t,draft);else render()}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-panel-act]');if(!b)return;const t=b.dataset.task?materialize(+b.dataset.task):null,id=b.dataset.field,k=b.dataset.panelAct;
 if(k==='template'){
 const form=panel.querySelector('form'),d=new FormData(form),draft={...newTaskDraft,title:d.get('title')};
 for(const k of [...baseFieldKeys,...Object.keys(fields).filter(key=>key.startsWith('custom'))])if(form.elements.namedItem(k))draft[k]=k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'?+d.get(k):d.get(k);
 if(form.elements.namedItem('status'))draft.status=+d.get('status');
 templateForm(draft);return;
 }
 if(k==='editfield'){editField(id);return}
 if(k==='addfield'){editField();return}
 if(k==='deletefield'){deleteField(id);return}
 if(!t)return;
 if(k==='archivehistory'||k==='restorehistory'){
   if(k==='archivehistory')show('Убрать в архив?',t.title,'<p class="panelnote">Статус и шаги останутся. Вернуть задачу можно из меню вида.</p>','В архив',()=>{
    const fresh=materialize(t.id);fresh.archived=true;fresh.planned='';fresh.today=false;persist();say('Задача в архиве');
   });
   else restoreHistory(t.id);
   return
 }
 if(k==='taskvalue'){taskValueEditor(t.id,b.dataset.taskField);return}
 if(k==='editstep'){editStep(t.id,+b.dataset.stepId,true);return}
 if(k==='up'||k==='down'){const i=steps(t).findIndex(s=>s.id===+b.dataset.stepId);reorderStep(t,i,i+(k==='up'?-1:1));return}
 if(k==='addstep'){const draft=collectDraft();show('Новый шаг','Шаг появится внутри задачи «'+t.title+'».',field('Название',inputs('s','','text','required maxlength="100"')),'Добавить',d=>{
 const title=d.get('s').trim();if(!title){say('Введи название шага');return false}
 (t.steps??=[]).push({id:nextId(),title,done:false});propagate(t);persist();render();restoreDraft(t,draft);return false;
 });panel.querySelectorAll('.cancel,.close').forEach(b=>b.onclick=()=>restoreDraft(t,draft));}});
panel.addEventListener('contextmenu',e=>{const row=e.target.closest('[data-field-key]');if(!row)return;e.preventDefault();editField(row.dataset.fieldKey)});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset?.dashDone){const t=materialize(+el.dataset.dashDone);if(!t)return;el.checked=t.status===3;if(t.status===3)statusMove(t,t.dashPrevStatus??2);else statusMove(t,3,{dashPrevStatus:t.status});return}
 if(el.dataset?.toggleStep){const draft=collectDraft(),t=materialize(+el.dataset.task);const s=steps(t).find(s=>s.id===+el.dataset.toggleStep);if(!s)return;const before=t.status;s.done=el.checked;propagate(t);persist();render();if(panel.open)restoreDraft(t,draft);if(before!==t.status)say(t.status===3?'Все шаги выполнены. Задача в «Сделано».':'Задача возвращена в «В процессе».');return}
 if(panel.open&&el.name==='boardShowNotes'&&el.closest('.board-note-setting')){
  vs().boardShowNotes=el.checked;persist();render(false);return
 }
 if(panel.open&&el.name==='boardShowSteps'&&el.closest('.kanban-step-settings')){
  vs().boardShowSteps=el.checked;panel.querySelector('.kanban-step-options').hidden=!el.checked;persist();render(false);return
 }
 if(panel.open&&el.name==='boardProgress'&&el.closest('.kanban-step-settings')&&el.checked&&Object.hasOwn(dashStepModes,el.value)){
  vs().boardProgress=el.value;persist();render(false);return
 }
 if(panel.open&&el.closest('.property-row')){const k=el.name,v=vs();if(el.checked&&!v.visible.includes(k))v.visible.push(k);if(!el.checked)v.visible=v.visible.filter(x=>x!==k);persist();render();}});

let touchMove=null;
function touchLane(x,y){
 const lane=document.elementFromPoint(x,y)?.closest('.board [data-lane]');
 return lane&&lane.dataset.lane!==''?lane:null;
}
function touchGhost(g){
 if(touchMove!==g||!g.active)return;
 const rect=g.board.getBoundingClientRect();
 const inside=g.y>=rect.top-16&&g.y<=rect.bottom+16;
 const margin=Math.min(48,rect.width*.12);
 if(inside&&g.x>rect.left-20&&g.x<rect.right+20){
  if(g.x>rect.right-margin)g.board.scrollLeft+=Math.min(16,(g.x-rect.right+margin)*.38);
  if(g.x<rect.left+margin)g.board.scrollLeft-=Math.min(16,(rect.left+margin-g.x)*.38);
 }
 const lane=touchLane(g.x,g.y);
 if(lane!==g.lane){g.lane?.classList.remove('drag-target');lane?.classList.add('drag-target');g.lane=lane}
 g.ghost.style.transform='translate3d('+Math.max(3,Math.min(innerWidth-g.width-3,g.x-g.offset))+'px,'+(g.y+13)+'px,0)';
 g.animation=requestAnimationFrame(()=>touchGhost(g));
}
function touchCleanup(g){
 clearTimeout(g.timer);cancelAnimationFrame(g.animation);
 g.ghost?.remove();g.card.classList.remove('touch-source');g.board.classList.remove('touch-moving');g.lane?.classList.remove('drag-target');touchMove=null;
}
const boardSurface=$('#content');
boardSurface.addEventListener('touchstart',e=>{
 if(e.touches.length!==1){if(touchMove)touchCleanup(touchMove);return}
 const hit=e.target.closest('.board .card[data-act=task]'),card=hit?.closest('.card-shell[draggable=true]');
 if(!card||panel.open)return;
 const p=e.touches[0],r=card.getBoundingClientRect(),board=card.closest('.board');
 const g={id:+card.dataset.dragTask,tid:p.identifier,x:p.clientX,y:p.clientY,startX:p.clientX,startY:p.clientY,offset:p.clientX-r.left,width:Math.min(r.width,innerWidth-12),card,board,active:false};
 touchMove=g;g.timer=setTimeout(()=>{
  if(touchMove!==g)return;
  g.active=true;g.card.classList.add('touch-source');g.board.classList.add('touch-moving');
  const ghost=document.createElement('div');ghost.setAttribute('aria-hidden','true');ghost.className='touch-ghost';ghost.style.width=g.width+'px';ghost.textContent=byId(g.id)?.title||'';document.body.append(ghost);g.ghost=ghost;touchGhost(g);
 },270);
},{passive:true});
document.addEventListener('touchmove',e=>{
 const g=touchMove;if(!g)return;
 const p=Array.from(e.changedTouches).find(t=>t.identifier===g.tid);if(!p)return;
 if(!g.active&&Math.hypot(p.clientX-g.startX,p.clientY-g.startY)>9){touchCleanup(g);return}
 g.x=p.clientX;g.y=p.clientY;
 if(g.active&&e.cancelable)e.preventDefault();
},{passive:false});
document.addEventListener('touchend',e=>{
 const g=touchMove;if(!g)return;
 const p=Array.from(e.changedTouches).find(t=>t.identifier===g.tid);if(!p)return;
 if(!g.active){touchCleanup(g);return}
 if(e.cancelable)e.preventDefault();
 const lane=touchLane(p.clientX,p.clientY),t=byId(g.id);
 touchCleanup(g);
 if(t&&lane&&t.status!==+lane.dataset.lane)statusMove(t,+lane.dataset.lane);
},{passive:false});
document.addEventListener('touchcancel',()=>{if(touchMove)touchCleanup(touchMove)});
boardSurface.addEventListener('contextmenu',e=>{if(touchMove)e.preventDefault()});

document.addEventListener('dragstart',e=>{if(touchMove){e.preventDefault();return}const s=e.target.closest('[data-step]');const c=e.target.closest('[data-drag-task]');if(s){movingStep={task:+s.dataset.task,id:+s.dataset.step};moving=null;}else if(c){moving=+c.dataset.dragTask;movingStep=null;}else return;e.dataTransfer.setData('text/plain',String(moving??movingStep.id));e.dataTransfer.effectAllowed='move'});
document.addEventListener('dragover',e=>{const s=e.target.closest('[data-step]'),l=e.target.closest('[data-lane]');if(movingStep&&s&&+s.dataset.task===movingStep.task||moving&&l&&l.dataset.lane!==''){e.preventDefault();e.dataTransfer.dropEffect='move'}});
document.addEventListener('drop',e=>{const s=e.target.closest('[data-step]'),l=e.target.closest('[data-lane]');if(movingStep&&s&&+s.dataset.task===movingStep.task){e.preventDefault();const t=byId(movingStep.task);reorderStep(t,steps(t).findIndex(x=>x.id===movingStep.id),steps(t).findIndex(x=>x.id===+s.dataset.step));}else if(moving&&l&&l.dataset.lane!==''){e.preventDefault();const t=byId(moving);if(t.status!==+l.dataset.lane)statusMove(t,+l.dataset.lane)}moving=null;movingStep=null});
document.addEventListener('dragend',()=>{moving=null;movingStep=null});
function restoreHistory(id,returnToArchive=false){
 const t=materialize(id);if(!t?.archived)return;
 const commit=status=>{
  const fresh=materialize(id);if(!fresh?.archived)return;
  fresh.archived=false;fresh.archiveNeedsStatus=false;fresh.status=status;fresh.planned='';fresh.today=false;persist();render(false);say('Задача возвращена в «'+S[status]+'»');
 };
 if(t.archiveNeedsStatus??t.sourceStage==='Архив'){
  show('Вернуть из архива',t.title,field('В какой столбец',sel('status',S.map((name,i)=>[i,name]),t.status)),'Вернуть',d=>commit(+d.get('status')));
 }else{commit(t.status);if(returnToArchive)historyDialog();else taskDetails(t)}
}
function historyDialog(){
 const items=tasks.filter(t=>t.archived);
 show('Архив задач','Карточки скрыты на доске и в плане дня. Здесь можно открыть или вернуть любую из них.',
  items.length?items.map(t=>'<div class="history-row"><button type="button" class="rowopen" data-history-open="'+t.id+'">'+esc(t.title)+'</button><button type="button" class="tool" data-history-restore="'+t.id+'">Вернуть</button></div>').join(''):'<p class="panelnote">Архив пока пуст.</p>','Закрыть',()=>{});
 panel.querySelector('.cancel').hidden=true;
 panel.querySelectorAll('[data-history-open]').forEach(b=>b.onclick=()=>taskDetails(byId(+b.dataset.historyOpen)));
 panel.querySelectorAll('[data-history-restore]').forEach(b=>b.onclick=()=>restoreHistory(+b.dataset.historyRestore,true));
}
function act(k,id,key){const v=vs(); if(k==='view'){highlightedTask=null;linkBoard=null;goalsMode=false;view=id;render();return}
 if(k==='goals'){highlightedTask=null;linkBoard=null;goalsMode=true;render();return}
 if(k==='columneye'){setColumnOptions($('#column-options').hidden);return}
 if(k==='showkanban'&&screen==='dashboard'&&byId(id)){
  bridge.postMessage({type:'deeds:open-kanban',id});return
 }
 if(k==='viewmore'){setColumnOptions(false);setViewOptions($('#view-options').hidden);return}
 if(['taborder','addview','filter','sort','group','fields','history'].includes(k))setViewOptions(false,true);
 if(k==='taborder'){tabOrderDialog();return}
 if(k==='goalactive'||k==='goalclosed'){goalBucket=k==='goalclosed'?'closed':'active';render();return}
 if(k==='addTodayMenu'){newToday();return}
 if(k==='cancelNewToday'){closeNewToday();return}
 if(k==='picker'||k==='todayFromBoard'){picker();return}
 if(k==='dashfields'){dashSettings();return}
 if(k==='dashprop'){dashEditProp(id,key);return}
 if(k==='dashsteps'){if(dashStepsClosed.has(id))dashStepsClosed.delete(id);else dashStepsClosed.add(id);persist();render(false);document.querySelector('[data-dash-card="'+id+'"] .dash-steps-toggle')?.focus({preventScroll:true});return}
 if(k==='dashaddstep'){dashAddStep(id);return}
 if(k==='dashtitle'){dashEditTitle(id);return}
 if(k==='dashstepedit'){editStep(id,Number(key));return}
 if(k==='dashexpand'){if(dashOpen.has(id))dashOpen.delete(id);else dashOpen.add(id);render(false);document.querySelector('[data-act=dashexpand][data-id="'+id+'"]')?.focus({preventScroll:true});return}
 if(['plan','unplan','starttoday','donetoday'].includes(k)){const t=materialize(id);if(!t)return;if(k==='plan'||k==='unplan'){setPlan(t,k==='plan');return}if(isActive(t))statusMove(t,k==='starttoday'?2:3);return}

 if(k==='addgoal'){editGoal();return}
 if(k==='opengoal'){editGoal(goals.find(g=>g.id===id));return}
 if(k==='goalnewtask'){task({goal:id});return}
 if(k==='goalsteps'){
  if(goalStepsClosed.has(id))goalStepsClosed.delete(id);else goalStepsClosed.add(id);
  persist();render(false);document.querySelector('[data-act=goalsteps][data-id="'+id+'"]')?.focus({preventScroll:true});return
 }
 if(k==='expandsteps'){
  const closed=new Set(v.boardClosedSteps||[]);
  if(closed.has(id))closed.delete(id);else closed.add(id);
  v.boardClosedSteps=[...closed];persist();render(false);
  document.querySelector('.kanban-step-toggle[data-id="'+id+'"]')?.focus({preventScroll:true});return
 }
 if(k==='task'){task(tasks.find(t=>t.id===id));return}
 if(k==='new'){task({});return}
 if(k==='lanenew'){const t=laneDrafts[id];if(t)task(t);return}
 if(k==='filter')show('Фильтр','Настройка только для вида «'+v.name+'».',field('Тег',sel('filter',[['','Все теги'],...tagOptions()],v.filter)),'Применить',d=>{v.filter=d.get('filter')});
 if(k==='sort')show('Сортировка','Настройка только для вида «'+v.name+'».',field('Сортировать по',sel('sort',[['','Без сортировки'],['title','Название'],...fopts()],v.sort))+check('desc','В обратном порядке',v.desc),'Применить',d=>{v.sort=d.get('sort');v.desc=d.has('desc')});
 if(k==='group')show('Группы','На доске это колонки, в таблице — заголовки групп.',field('Группировать по',sel('group',[['','Без групп'],...fopts()],v.group)),'Применить',d=>{v.group=d.get('group')});
 if(k==='fields'){fieldPanel();return}
 if(k==='history'){historyDialog();return}
 if(k==='addview')show('Новое представление','Данные те же, настройки сохраняются отдельно.',field('Название',inputs('name','','text','required maxlength="24"'))+field('Вид',sel('layout',[['board','Канбан'],['table','Таблица']],'board')),'Создать',d=>{const name=d.get('name').trim();if(!name){say('Введи название вида');return false}const layout=d.get('layout');views.push({name,layout,group:layout==='board'?'status':'',visible:layout==='board'?['tag','due']:['status','tag','due']});view=views.length-1});
}
$('#device').onclick=e=>{phone=!phone;$('#stage').classList.toggle('phone',phone);e.currentTarget.setAttribute('aria-pressed',phone);e.currentTarget.textContent=phone?'▣ Вид с Mac':'▯ Вид с телефона'};
$('main').onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;if(b.dataset.navEdit&&navSuppress?.key===b.dataset.navEdit&&navSuppress.until>Date.now()){navSuppress=null;return}act(b.dataset.act,Number(b.dataset.id),b.dataset.key)};
$('#nav-deeds').onclick=()=>{screen='deeds';render()};$('#nav-dash').onclick=()=>{screen='dashboard';render()};
function revealKanbanTask(){
 const card=$('[data-kanban-target=true]'),board=$('#kanban-board');
 if(!card||!board)return;
 revealedTask=true;
 requestAnimationFrame(()=>{
  const rect=card.getBoundingClientRect(),bounds=board.getBoundingClientRect();
  board.scrollLeft+=rect.left-bounds.left-(bounds.width-rect.width)/2;
  card.querySelector('.card').focus({preventScroll:true});
  bridge.postMessage({type:'deeds:locate',offset:rect.top,height:rect.height});
 });
}
deedsNotify=say;
if(highlightedTask){
 const target=byId(highlightedTask);
 let boardIndex=views.findIndex(v=>v.layout==='board'&&v.group==='status'&&!v.today&&!v.filter);
 if(boardIndex<0)boardIndex=views.findIndex(v=>v.layout==='board'&&(!v.filter||v.filter===target?.tag));
 if(boardIndex<0)boardIndex=views.findIndex(v=>v.layout==='board');
 // A badly edited older setup can have no saved board view; do not mutate it to handle a link.
 if(boardIndex<0)linkBoard={name:'Канбан',layout:'board',group:'status',visible:['status','tag','due']};
 else view=boardIndex;
 if(!target){highlightedTask=null;say('Задача не найдена на доске.')}
}
render(false);
let seenDay=relDate(),seenPlan=todayDate();
function refreshDates(){
 const day=relDate(),plan=todayDate();
 if(seenDay===day&&seenPlan===plan)return;
 seenDay=day;seenPlan=plan;render(false);
}
// Focus/visibility aren't guaranteed for a nested iframe while the app resumes.
window.addEventListener('focus',refreshDates);
window.addEventListener('pageshow',refreshDates);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDates()});
function refreshAtMinute(){setTimeout(()=>{refreshDates();refreshAtMinute()},60_000-Date.now()%60_000+5)}
refreshAtMinute();
const stage=document.querySelector('.stage');
const reportHeight=()=>bridge.postMessage({type:'deeds:height',height:Math.ceil(stage.getBoundingClientRect().height)});
new ResizeObserver(reportHeight).observe(stage);reportHeight();
new MutationObserver(()=>bridge.postMessage({type:'deeds:overlay',open:panel.open}))
 .observe(panel,{attributes:true,attributeFilter:['open']});
}
<\/script></html>
`,h=n(),g=async t=>{let{data:n,error:r}=await e.from(`private_deeds_pilots`).select(`state,revision`).eq(`owner_id`,t).maybeSingle();if(r)throw r;return n?{state:l(n.state),revision:n.revision}:null},_={notes:`Заметка`,due:`Срок`,title:`Название`,status:`Статус`,steps:`Шаги`,completed:`Дата завершения`,planned:`План на день`,views:`Виды`,fields:`Поля`,goals:`Цели`,template:`Шаблон`,tabOrder:`Порядок вкладок`},v=[`Бэклог`,`Взять в работу`,`В процессе`,`Сделано`,`Отменено`];function y(e,t){return e===`status`&&typeof t==`number`?v[t]||`—`:typeof t==`string`?t||`Пусто`:typeof t==`boolean`?t?`Да`:`Нет`:t==null?`Пусто`:JSON.stringify(t,null,2)}function b({userId:n,dark:o,mode:c,embedded:u,targetTask:d}){let[v,b]=(0,s.useState)(),[x,S]=(0,s.useState)(0),[C,w]=(0,s.useState)(!1),[T,E]=(0,s.useState)(630),[D,O]=(0,s.useState)(!1),[k,A]=(0,s.useState)(!1),[j,M]=(0,s.useState)(null),[N,P]=(0,s.useState)(null),F=(0,s.useRef)(null),I=(0,s.useRef)(null),L=(0,s.useRef)(null),R=(0,s.useRef)(Promise.resolve()),z=(0,s.useRef)(-1),B=(0,s.useRef)(!1),V=(0,s.useRef)(o);V.current=o;let H=e=>L.current?.postMessage({type:`deeds:message`,text:e}),U=e=>{!B.current||e.revision<=z.current||(z.current=e.revision,L.current?.postMessage({type:`deeds:state`,state:e.state}))};(0,s.useEffect)(()=>{B.current=!0;let e=!1,t=async(t=!1)=>{try{let r=await g(n);if(e)return;t&&(O(!1),b(r)),r?U(r):t||(L.current?.close(),L.current=null,b(null))}catch{t&&!e&&O(!0)}};t(!0);let r=window.setInterval(()=>{document.visibilityState===`visible`&&t()},1e4),i=()=>void t();return window.addEventListener(`focus`,i),()=>{e=!0,B.current=!1,clearInterval(r),window.removeEventListener(`focus`,i),L.current?.close(),L.current=null}},[n,x]),(0,s.useEffect)(()=>{if(u)return u.overlay(C),()=>u.overlay(!1);let e=I.current?.closest(`.sh-main`);if(e&&C)return e.setAttribute(`data-frame-overlay`,`true`),()=>e.removeAttribute(`data-frame-overlay`)},[C,u]),(0,s.useEffect)(()=>{L.current?.postMessage({type:`deeds:theme`,dark:o})},[o]),(0,s.useEffect)(()=>{N&&!F.current?.open&&F.current?.showModal()},[N]),(0,s.useEffect)(()=>{let e=0,t=()=>{cancelAnimationFrame(e),e=requestAnimationFrame(()=>{let e=I.current;if(!e||!L.current)return;let t=e.getBoundingClientRect(),n=e.closest(`.sh-main`)?.getBoundingClientRect(),r=window.visualViewport,i=Math.max(t.top,n?.top??0,r?.offsetTop??0),a=Math.min(t.bottom,n?.bottom??window.innerHeight,(r?.offsetTop??0)+(r?.height??window.innerHeight));L.current.postMessage({type:`deeds:viewport`,top:Math.max(0,i-t.top),height:Math.max(0,a-i)})})};return t(),window.addEventListener(`scroll`,t,!0),window.addEventListener(`resize`,t),window.visualViewport?.addEventListener(`resize`,t),window.visualViewport?.addEventListener(`scroll`,t),()=>{cancelAnimationFrame(e),window.removeEventListener(`scroll`,t,!0),window.removeEventListener(`resize`,t),window.visualViewport?.removeEventListener(`resize`,t),window.visualViewport?.removeEventListener(`scroll`,t)}},[v,T]);let W=async(t,r)=>{let i=f(t,r);for(let t=0;t<9&&B.current;t++){let t=await g(n);if(!t){b(null);return}if(!i.length){U(t);return}let{state:r,conflicts:a}=p(t.state,i);if(a.length){A(!1);let e=await new Promise(e=>P({conflicts:a,resolve:e}));if(!B.current)return;let t=new Set(a.filter((t,n)=>!e.has(n)&&t.task!==void 0&&[`steps`,`status`,`completed`].includes(t.key)).map(e=>e.task));i=i.flatMap(n=>{if(n.task!==void 0&&t.has(n.task)&&[`steps`,`status`,`completed`].includes(n.key))return[];let r=a.findIndex(e=>e.task===n.task&&e.key===n.key);return r<0?[n]:e.has(r)?[{...n,before:a[r].current}]:[]});continue}let{data:o,error:s}=await e.rpc(`save_private_deeds_pilot`,{p_expected:t.revision,p_state:r});if(s)throw s;if(typeof o==`number`){U({revision:o,state:r});return}}if(B.current)throw Error(`Повторите сохранение`)},G=(e,t)=>{let n=async()=>{if(B.current)try{await W(e,t),M(null)}catch{B.current&&(H(`Не удалось сохранить. Правки пока только в этой вкладке.`),M(()=>()=>G(e,t)))}finally{B.current&&(P(null),A(!1))}};R.current=R.current.then(n,n)},K=()=>{let e=I.current?.contentWindow;if(!e&&!u||!v)return;L.current?.close();let n=new MessageChannel;L.current=n.port1,n.port1.onmessage=({data:e})=>{if(e&&typeof e==`object`){if(e.type===`deeds:height`&&Number.isFinite(e.height)){let t=Math.max(280,Math.min(65e3,e.height+8));u?u.height(t):E(t)}if(e.type===`deeds:overlay`&&w(e.open===!0),e.type===`deeds:save`&&G(l(e.base),l(e.next)),e.type===`deeds:open-kanban`&&c===`dashboard`&&Number.isSafeInteger(e.id)&&e.id>0){let n=e.id;R.current.then(()=>{B.current&&(window.location.hash=t(`/s/deeds/card_`+n))})}e.type===`deeds:locate`&&c===`deeds`&&d&&Number.isFinite(e.offset)&&e.offset>=0&&Number.isFinite(e.height)&&requestAnimationFrame(()=>{let t=I.current,n=t?.closest(`.sh-main`);t&&n&&(n.scrollTop+=t.getBoundingClientRect().top+e.offset-n.getBoundingClientRect().top-Math.max(14,(n.clientHeight-e.height)/2))})}},w(!1);let r={type:`shatrovy:deeds:init`,state:v.state,mode:c,dark:V.current,targetTask:d};u?u.mount(m,r,n.port2):e?.postMessage(r,`*`,[n.port2])};return(0,s.useEffect)(()=>{u&&(D?u.access(`error`):v!==void 0&&(u.access(v?`enabled`:`off`),v&&K()))},[v,D,u]),D?c===`deeds`?(0,h.jsx)(i,{message:`Не удалось загрузить приватный пилот.`,onRetry:()=>{O(!1),b(void 0),S(e=>e+1)}}):null:v===void 0?c===`deeds`?(0,h.jsx)(r,{layout:`board`}):null:v===null?c===`deeds`?(0,h.jsx)(a,{}):null:(0,h.jsxs)(`section`,{className:u?void 0:`sh-dashboard-page`,"aria-label":`Приватный пилот задач`,children:[!u&&(c===`deeds`?(0,h.jsxs)(`header`,{className:`sh-dashboard-header sh-deeds-header`,children:[(0,h.jsx)(`a`,{className:`sh-dashboard-back`,href:t(`/`),children:`← Разделы`}),(0,h.jsx)(`a`,{href:t(`/s/dashboard`),children:`Мой дашборд →`})]}):(0,h.jsxs)(`header`,{className:`sh-dashboard-header`,children:[(0,h.jsx)(`p`,{className:`sh-muted`,children:`Приватный пилот · тестовые задачи`}),(0,h.jsx)(`a`,{href:t(`/s/deeds`),children:`Открыть доску →`})]})),j&&(0,h.jsxs)(`p`,{role:`alert`,children:[`Изменения ещё не сохранены. `,(0,h.jsx)(`button`,{type:`button`,onClick:j,children:`Повторить сохранение`})]}),!u&&(0,h.jsx)(`iframe`,{ref:I,className:`sh-dashboard-frame`,width:`100%`,height:T,sandbox:`allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox`,srcDoc:`<!doctype html>
<html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Дела · Шатровы</title>
<style>
.history-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #8886}
.history-row .rowopen{min-height:44px;min-width:0;overflow-wrap:anywhere}
.history-card-action{margin-top:10px;justify-self:start;min-height:44px}
.tone4{background:#a56050!important}

:root{color-scheme:light;--bg:#f3f5f0;--ink:#1f2c24;--muted:#58665c;--edge:#e2e8de;--green:#2d573b;--white:#fff;--shade:#e9ebe5;--r:16px}
*{box-sizing:border-box}body{margin:0;background:#e8e9e3;color:var(--ink);font:15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}button,input,select{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #377f62;outline-offset:3px}button{border:0}.stage{min-height:100dvh;background:var(--bg);margin:auto;container-type:inline-size}.stage.phone{max-width:402px;box-shadow:0 0 35px #0e29201e}.top{border-bottom:1px solid var(--edge);background:#faf9f5}.topin,.page{max-width:1392px;margin:auto;padding:0 38px}.topin{height:60px;display:flex;align-items:center;justify-content:space-between;gap:12px}.brand{display:flex;align-items:center;gap:9px;font-weight:650}.brand i{font-style:normal;background:#dce7dc;color:#284f40;border-radius:9px;padding:4px 8px}.trail{color:var(--muted);font-weight:400}.device{background:transparent;color:var(--green);font-size:13px;font-weight:650;padding:9px 10px;border-radius:10px;border:1px solid var(--edge)}
.page{padding-top:36px;padding-bottom:38px}.eyebrow{letter-spacing:.11em;text-transform:uppercase;font-size:10px;font-weight:750;color:#507260;display:flex;gap:7px;align-items:center}.eyebrow:before{content:"";width:6px;height:6px;background:#629579;border-radius:50%}h1{font-size:52px;line-height:1;letter-spacing:-.07em;margin:10px 0 9px}.summary{margin:0;color:var(--muted);font-size:14px}.hero{display:flex;align-items:end;justify-content:space-between;gap:12px}.primary{background:var(--green);color:white;border-radius:11px;padding:10px 15px;font-weight:650;white-space:nowrap;min-height:42px}
.tools{margin:26px 0 16px;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}.views,.controls{display:flex;gap:6px;max-width:100%;align-items:center}.views{background:#e8eae4;padding:4px;border-radius:12px;overflow:auto;scrollbar-width:none}.chip{padding:7px 11px;background:transparent;border-radius:8px;white-space:nowrap;font-size:13px;font-weight:650}.chip[aria-pressed=true]{background:white;box-shadow:0 1px 3px #162b2020}.tool{padding:8px 11px;border:1px solid var(--edge);background:#faf9f6;white-space:nowrap;border-radius:10px;font-size:13px}.tool.active{background:#dce8dd;color:var(--green)}
.sectionline{color:#59645b;font-size:12px;margin:0 0 10px;display:flex;justify-content:space-between;gap:8px}.mobilehint{display:none}.board{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(232px,1fr);gap:12px;overflow:auto;scroll-snap-type:x proximity;padding:1px 1px 10px;overscroll-behavior-x:contain}.lane{background:#eaece6;border-radius:var(--r);padding:10px;min-height:268px;scroll-snap-align:start}.lanehead{display:flex;align-items:center;gap:7px;margin:2px 2px 10px;font-weight:680;white-space:nowrap;font-size:13px}.lanehead .n{color:#626b65;font-size:12px;font-weight:500}.dot{width:8px;height:8px;border-radius:50%;background:#738076;display:inline-block;flex:none}.tone1{background:#a16b20}.tone2{background:#3679a5}.tone3{background:#3c815d}.card{width:100%;text-align:left;background:white;border:1px solid #dfe3dd;border-radius:13px;padding:12px 12px 10px;margin-bottom:8px;color:var(--ink);box-shadow:0 1px 2px #162d2010}.card:hover,.card:focus-visible{border-color:#7ba590}.title{font-weight:680;line-height:1.26;display:block}.parent{display:block;color:var(--muted);margin:0 0 5px;font-size:11px}.props{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}.pill{display:inline-flex;align-items:center;gap:5px;border-radius:6px;padding:2px 6px;font-size:11px;white-space:nowrap;background:#f0f1ec;color:#4b5750}.pill.tag{background:#e4ede3;color:#2d5a45}.pill.late{background:#f8e6e1;color:#8e3829}.laneadd{min-height:36px;background:transparent;color:#4b6556;font-size:13px;text-align:left;width:100%;border-radius:8px}.laneadd:hover{background:#dfe6dc}.tabwrap{overflow:auto;border:1px solid var(--edge);border-radius:14px;background:white}table{width:100%;border-collapse:collapse;white-space:nowrap;text-align:left}th,td{padding:11px 13px;border-bottom:1px solid #edf0ea;font-size:13px}th{color:#4b5c53;background:#f9faf7}.rowopen{padding:0;background:none;text-align:left;color:var(--green);font-weight:650}.group-row td{background:#eef1eb;font-weight:650}.empty{padding:20px;color:var(--muted)}.foot{font-size:12px;color:var(--muted);padding-top:12px}
dialog{background:#fff;color:var(--ink);border:1px solid var(--edge);border-radius:19px;width:min(460px,calc(100vw - 24px));padding:0;max-height:85dvh;box-shadow:0 22px 65px #182c2036}dialog::backdrop{background:#202d2750}dialog.phonepanel{max-width:380px;margin:auto auto 0;border-radius:19px 19px 0 0}form{padding:19px 20px 21px}.panelhead{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:12px}.panelhead h2{margin:0;font-size:23px;letter-spacing:-.04em}.close{cursor:pointer;border-radius:100%;background:#edf0ea;padding:5px 10px}.panelnote{margin:0 0 14px;color:var(--muted);font-size:13px}label.field{display:block;font-weight:630;font-size:13px;margin:12px 0}.field input:not([type=checkbox]),.field select{display:block;width:100%;padding:8px 10px;border-radius:8px;margin-top:4px;border:1px solid #ced8ce;background:#fafbf8}.check{display:flex;justify-content:space-between;gap:12px;align-items:center;min-height:39px;border-bottom:1px solid #edf0ea}.check input,input[type=checkbox]{accent-color:#286149;width:17px;height:17px}fieldset{border:1px solid var(--edge);border-radius:11px;margin:14px 0;padding:5px 11px}legend{padding:0 5px;font-size:13px;font-weight:700}.panelactions{display:flex;gap:8px;justify-content:end;margin-top:16px}.sectiontitle{font-size:14px;font-weight:700;margin:16px 0 2px}.viewtitle{font-weight:650}.toast{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);background:var(--green);color:white;padding:8px 14px;border-radius:10px;z-index:2;max-width:90vw;font-size:13px}
@container (max-width:620px){.topin,.page{padding-left:17px;padding-right:17px}.page{padding-top:23px}.topin{height:52px}.trail{display:none}h1{font-size:44px}.eyebrow{font-size:9px}.summary{font-size:12px}.primary{padding:9px 10px;font-size:13px}.tools{margin:21px 0 13px;gap:9px}.views,.controls{width:100%}.controls .tool{flex:1;padding:8px 5px;font-size:12px}.board{grid-auto-columns:min(79%,290px);margin-right:-17px;padding-right:17px}.mobilehint{display:inline}.lane{min-height:249px}.foot{padding-top:8px}}

.card-shell{border:1px solid #dfe3dd;background:#fff;border-radius:13px;margin-bottom:8px;box-shadow:0 1px 2px #162d2010;overflow:hidden}.card-shell[draggable=true]{cursor:grab}.card-shell .card{border:0;box-shadow:none;margin:0;padding-bottom:7px}.cardbar{display:flex;justify-content:space-between;align-items:center;padding:0 8px 6px}.mini{background:#edf1eb;color:var(--green);padding:4px 8px;border-radius:7px;font-size:12px;min-height:27px}.mini:disabled{opacity:.35;cursor:default}.progress{font-variant-numeric:tabular-nums}.step-list{padding:3px 8px 7px}.step-row{display:flex;gap:4px;align-items:center;min-height:34px;border-top:1px solid #edf0ea;font-size:12px}.step-row label{flex:1;display:flex;align-items:center;gap:5px;cursor:pointer}.step-row input:checked+span{text-decoration:line-through;color:var(--muted)}.goal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px}.goal-card{padding:15px;background:#fff;border:1px solid var(--edge);border-radius:var(--r)}.goal-task{display:block;width:100%;text-align:left;background:#f3f5ef;margin:5px 0;padding:7px 8px;border-radius:8px}.goal-card .summary{margin-bottom:10px}.property-row{display:flex;gap:9px;align-items:center;border-bottom:1px solid #edf0ea}.property-row .check{flex:1;border:0}.field-add{margin-top:12px}.danger{color:#8e3829}.toast{z-index:10}form fieldset .tool{margin:6px 0}
.property-icon{width:13px;height:13px;flex:none;display:inline-block;vertical-align:-2px}.goal-pill{background:#e8eaf5;color:#404b78}.goal-task .props{margin:5px 0 1px}.property-row>.property-icon{color:var(--green)} .progress{display:inline-flex;align-items:center;gap:4px}
[hidden]{display:none!important}.screens{display:flex;padding:3px;background:#e8ede6;border-radius:11px;gap:3px}.top{background:var(--bg)}body{background:#e8ede6}.views,.lane{background:#e8ede6}.card-shell,.goal-card,.day-block{border-color:var(--edge);border-radius:16px}.sectionline:has(#caption:empty):has(#hint:empty){display:none}.tool{background:#fff}.hero .primary{background:var(--ink)}.order-row{display:flex;align-items:center;gap:5px;border-bottom:1px solid var(--edge);padding:6px 0}.order-row>span{flex:1}.reorder{color:var(--green)}.card-actions{display:flex;gap:4px}.is-planned{background:#dce7dc}.field textarea{font:inherit;line-height:1.55;display:block;width:100%;min-height:86px;padding:8px 10px;margin-top:4px;border:1px solid #ced8ce;border-radius:8px;background:#fafbf8;color:var(--ink);resize:vertical;overflow-wrap:anywhere;white-space:pre-wrap;overflow:hidden}.day-intro{background:var(--ink);color:#fff;border-radius:19px;margin:20px 0 15px;padding:16px 18px;font-size:13px}.day-intro strong{font-size:clamp(23px,5cqw,38px);line-height:1.3}.day-intro p{margin:3px 0 0;color:#dce8df}.day-block{margin:12px 0;background:#fff;border:1px solid var(--edge);padding:13px 15px}.day-block h2{margin:0 0 8px;font-size:20px}.day-block h2 span{font-size:12px;color:var(--muted);font-weight:550}.today-task{padding:9px 0;border-top:1px solid var(--edge);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.dash-open{background:none;text-align:left;padding:0;min-width:0;overflow-wrap:anywhere}.dash-actions{display:flex;gap:4px;flex-wrap:wrap}.dash-actions button{background:#f3f5f0}.version,.pickrow{display:flex;align-items:flex-start;gap:8px;padding:7px 0;overflow-wrap:anywhere}.version span{white-space:pre-wrap;min-width:0}.pickrow small{display:block;color:var(--muted)}.goal-task,.card .title{overflow-wrap:anywhere}
@container (max-width:620px){.topin{gap:4px}.device{font-size:11px;padding:6px}.screens .chip{padding:6px 7px;font-size:11px}.brand{font-size:12px;gap:4px} .hero h1{font-size:clamp(32px,10cqw,44px)} .cardbar{gap:4px}.cardbar .mini{padding:4px 5px}}
.unified-plan{margin:18px 0 14px;padding:15px 16px}.plan-header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:10px}.plan-header h2{margin-bottom:2px}.plan-sub{border-top:1px solid var(--edge);margin-top:8px;padding-top:9px}.plan-sub h3,.plan-sub summary{font-size:14px;font-weight:680;line-height:1.45;margin:0 0 4px}.plan-sub summary{cursor:pointer}.plan-sub h3 span,.plan-sub summary span{color:var(--muted);font-size:12px;font-weight:550;margin-left:5px}.plan-sub .panelnote{margin:5px 0}.dash-context{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.dash-context section{background:#fff;border:1px solid var(--edge);border-radius:16px;padding:13px 15px}.dash-context h2{font-size:17px;margin:0 0 3px}.dash-context p{font-size:13px;color:var(--muted);margin:0}.legacy-demo{font-size:14px;padding-left:19px;color:var(--muted)}@container (max-width:620px){.dash-context{grid-template-columns:1fr}.unified-plan{padding:12px}.plan-header{gap:7px}.plan-header h2{font-size:19px}}
.dashboard-layout{display:grid;grid-template-columns:minmax(0,1.56fr) minmax(0,1fr);gap:16px;align-items:start;margin-top:22px}
.dashboard-main,.dashboard-side{display:grid;gap:14px;min-width:0}.dash-section{background:#fff;border:1px solid var(--edge);border-radius:20px;padding:17px 18px;min-width:0}
.dash-section h2{margin:0;font-size:19px;letter-spacing:-.035em;line-height:1.2}.dash-section .summary{margin-top:5px}
.dash-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.dash-kicker{display:block;color:#9ebba7;font-size:10px;font-weight:750;letter-spacing:.14em;text-transform:uppercase;margin-bottom:9px}
.dash-meter{background:linear-gradient(112deg,#202f27,#2c4938);color:#fff;border:0;padding:19px 21px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.dash-meter h2{font-size:clamp(23px,3cqw,31px);color:#fff}.dash-meter p{margin:5px 0 0;color:#dce6dd;font-size:14px}.dash-meter small{color:#b4c8b9;display:block;margin-top:5px}
.dash-ring{width:80px;height:80px;flex:none;border-radius:50%;background:conic-gradient(#b3e1a9 var(--percent),#ffffff24 0);display:grid;place-items:center}
.dash-ring span{display:grid;place-items:center;width:66px;height:66px;border-radius:50%;background:#2b4435;color:#fff;font-size:20px;font-weight:740;font-variant-numeric:tabular-nums}
.dash-toolbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.dash-toolbar .tool{border:1px solid var(--edge);background:#f8faf6}.dash-toolbar .primary{padding:8px 11px;background:var(--green);font-size:13px}
.dash-card-list{display:grid;gap:8px}.dash-card{border:1px solid var(--edge);border-radius:14px;background:#fff;overflow:hidden}.dash-card[open]{border-color:#cddacf}
.dash-task-head{display:flex;align-items:center;gap:8px;padding:7px 9px;min-width:0}.dash-task-title{background:none;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:9px;flex:1;min-width:0;padding:6px 4px;line-height:1.35;font-weight:650;font-size:14px}
.dash-task-title span:first-child{overflow-wrap:anywhere}.dash-chevron{flex:none;color:var(--muted);font-size:15px}.dash-card.is-done .dash-task-title span:first-child{text-decoration:line-through;color:var(--muted)}
.dash-check{display:grid;place-items:center;cursor:pointer;width:35px;height:37px;flex:none}.dash-check input{width:20px;height:20px;margin:0;accent-color:var(--green);cursor:pointer}
.dash-card-body{border-top:1px solid #ecf0ea;padding:11px 12px 12px;background:#f8faf7}.dash-properties{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 10px}.dash-properties .field,.dash-properties .check{margin:0;min-width:0}
.dash-properties input:not([type=checkbox]),.dash-properties select,.dash-properties textarea{width:100%;min-width:0;font-size:13px}.dash-properties textarea{resize:vertical;min-height:76px;max-height:34vh}.dash-properties .wide{grid-column:1/-1}
.dash-field-icon{display:inline-flex;align-items:center;gap:5px}.dash-edit-actions{display:flex;gap:7px;align-items:center;margin-top:10px;flex-wrap:wrap}
.dash-edit-actions .primary{padding:7px 10px;font-size:12px}.dash-reason{font-size:11px;padding:3px 6px;background:#ffeddc;color:#81491c;border-radius:6px;font-weight:700;white-space:nowrap}.dash-reason.due-today{background:#f2f0db;color:#645921}
.dash-card-list + .dash-finished,.dash-finished{margin-top:12px}.dash-finished summary{cursor:pointer;color:var(--muted);font-size:13px;font-weight:660;margin-bottom:8px}.dash-dim{color:var(--muted);font-size:12px;margin:5px 0 8px}
.dash-quick{font-size:12px;border-radius:8px;padding:6px 9px;background:#edf3ec;color:var(--green);font-weight:680;flex:none}.dash-quick:hover,.dash-toolbar .tool:hover{background:#e5eee4}
.dash-rail-group{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dash-metric{border-radius:12px;background:#f0f4ee;padding:10px;min-width:0}.dash-metric small{color:var(--muted);display:block}.dash-metric b{font-size:17px;white-space:nowrap}
.dash-aux-row{display:flex;gap:8px;align-items:center;border-top:1px solid #edf1eb;padding:8px 0;font-size:13px}.dash-aux-row input{accent-color:var(--green);margin:0}.dash-aux-row:first-of-type{border-top:0}.dash-aux-row:last-child{padding-bottom:0}
.dash-event-time{flex:0 0 45px;color:var(--muted);font-variant-numeric:tabular-nums}.dash-moods{display:flex;flex-wrap:wrap;gap:5px}.dash-moods button{font-size:12px}
.dash-foot{background:none;color:var(--muted);font-size:12px;padding:0 0 6px;text-align:left;text-decoration:underline;text-underline-offset:3px;justify-self:start}
.dash-picker-tabs{display:flex;gap:4px;flex-wrap:wrap;margin:0 0 11px}.dash-picker-tabs .chip{background:#eff3ed;padding:6px 8px;font-size:12px}.dash-picker-tabs .chip[aria-pressed=true]{background:#dcebdc;color:#21432c}
@container(max-width:715px){.dashboard-layout{grid-template-columns:minmax(0,1fr);margin-top:16px;gap:12px}.dashboard-main,.dashboard-side{display:contents}.dash-meter{grid-row:1}.dash-today{grid-row:2}.dash-attention{grid-row:3}.dash-calendar{grid-row:4}.dash-section{padding:14px}.dash-meter{padding:17px}.dash-ring{width:67px;height:67px}.dash-ring span{width:54px;height:54px;font-size:17px}.dash-section h2{font-size:17px}.dash-meter h2{font-size:26px}.dash-heading{flex-wrap:wrap}.dash-task-head{gap:4px;padding-left:4px}.dash-task-title{padding-left:0}.dash-reason{white-space:normal}}

.dash-inline{padding:0}.dash-properties .field{display:block}.dash-properties .field .dash-field-icon{display:inline-flex;margin-bottom:3px}.dash-properties .field :is(input,textarea,select){margin-top:0}
.dash-properties .dash-goal{grid-column:1/-1}.dash-attention .dash-task-head{flex-wrap:wrap}.dash-attention .dash-task-title{flex-basis:160px}.dash-attention .dash-task-title span:first-child{min-width:0}
.dash-moods button[aria-pressed=true]{background:#e2eee0;color:#234332;box-shadow:none}.dash-foot{margin-top:-5px}
@container(max-width:715px){.dash-attention .dash-task-head{gap:4px 8px;padding:7px 8px}.dash-attention .dash-task-title{flex:1 0 100%;text-align:left}.dash-attention .dash-quick{margin-left:auto}.dash-foot{grid-row:8}}

html.dash-theme{color-scheme:dark;--bg:#0c0c0c;--ink:#fafafa;--muted:#a3a3a3;--edge:#303030;--green:#ededed;--white:#181818;--shade:#262626}
html.dash-theme body{background:#0c0c0c;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.dash-theme .stage,.dash-theme .top{background:#0c0c0c}.dash-theme .top{border-color:#202020}
.dash-theme .brand i,.dash-theme .screens{background:#262626;color:#ddd}.dash-theme .screens .chip{color:#aaa}.dash-theme .screens .chip[aria-pressed=true]{background:#181818;color:#fff}
.dash-theme .page{max-width:566px;padding:11px clamp(16px,5cqw,38px) 25px}.dash-theme .hero{display:none}
.dash-theme :is(button,input,select,textarea):focus-visible{outline-color:#a1a1a1}
.dash-tabs{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:3px;background:#262626;border-radius:15px;margin-bottom:26px}
.dash-tabs button{min-height:44px;background:transparent;border-radius:12px;color:#fafafa;font-size:15px;font-weight:520}
.dash-tabs button[aria-pressed=true]{background:#181818;font-weight:720;box-shadow:0 1px 3px #ffffff18}
.dash-greeting{margin:0 0 19px}.dash-greeting h1{font-size:clamp(35px,10cqw,46px);margin:3px 0 0;font-weight:800;letter-spacing:-.05em;line-height:1.07}
.dash-clock{margin:0;color:#a3a3a3;font-size:11px;text-transform:uppercase;line-height:1.4}.dash-quote{margin:8px 0 0;color:#a3a3a3;font-size:14px;line-height:1.4}
.dash-theme .dashboard-layout,.dash-theme .dashboard-main,.dash-theme .dashboard-side{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:0;padding:0}
.dash-theme :is(.dash-meter,.dash-today,.dash-attention,.dash-calendar,.dash-foot){grid-row:auto}
.dash-theme .dash-section{background:#181818;border:1px solid #303030;border-radius:24px;padding:20px;box-shadow:0 1px 2px #ffffff0d;color:#fafafa}
.dash-theme .dash-section h2{font-size:21px;font-weight:700;letter-spacing:-.035em;color:inherit}.dash-theme .dash-heading{flex-wrap:nowrap;gap:6px;margin-bottom:12px}
.dash-theme .dash-meter{background:#e5e5e5;color:#181818;border:0;margin-bottom:10px;padding:20px;min-height:104px}
.dash-theme .dash-meter h2{font-size:26px}.dash-theme .dash-meter p{margin:5px 0 0;color:#181818;font-size:14px}.dash-theme .dash-meter strong{font-weight:550}
.dash-theme .dash-ring{width:64px;height:64px;background:conic-gradient(#ff9900 var(--percent),#aaa 0)}.dash-theme .dash-ring span{width:54px;height:54px;background:#e5e5e5;color:#181818;font-size:16px}
.dash-theme .pill{background:#262626;color:#fafafa;font-size:12px}.dash-theme .dash-toolbar{margin-left:auto;justify-content:flex-end;flex-wrap:nowrap;gap:5px}.dash-theme .dash-toolbar .tool{width:32px;height:34px;background:transparent;color:#ddd;border:0;padding:3px;font-size:19px}
.dash-theme .dash-toolbar .primary{border-radius:50%;width:44px;height:44px;min-height:44px;padding:0;background:#e5e5e5;color:#181818;display:grid;place-items:center}
.dash-theme .dash-toolbar .primary .nav-glyph{display:block;width:24px;height:24px}
[data-theme=light] .dash-theme .dash-toolbar .primary,[data-theme=light].dash-theme .dash-toolbar .primary{background:#262322;color:#fff}
.dash-theme .dash-card{background:#262626;border:0;border-radius:16px}.dash-theme .dash-card-list{gap:7px}.dash-theme .dash-task-head{padding:7px 12px 7px 6px;min-height:58px}.dash-theme .dash-task-title{font-size:15px;line-height:1.32;color:#fafafa}.dash-theme .dash-task-title small{display:block;color:#a3a3a3;font-size:12px;font-weight:400;margin-top:3px}
.dash-theme .dash-check{width:34px;height:34px}.dash-theme .dash-check input{appearance:none;display:grid;place-items:center;border:1.5px solid #737373;border-radius:50%;background:#181818}
.dash-theme .dash-check input:checked{background:#e5e5e5;border-color:#e5e5e5}.dash-theme .dash-check input:checked::after{content:"✓";color:#181818;font-size:13px;font-weight:730}
.dash-theme .dash-card-body{background:#262626;border-color:#383838;padding-inline:14px}.dash-theme .dash-properties :is(input:not([type=checkbox]),select,textarea),
.dash-theme #panel :is(input:not([type=checkbox]),select,textarea){background:#181818;border-color:#494949;color:#fafafa}
.dash-theme :is(.tool,.dash-quick,.dash-metric,.dash-picker-tabs .chip,.dash-moods .chip){background:#262626;border-color:#3a3a3a;color:#ededed}.dash-theme :is(.dash-moods,.dash-picker-tabs) .chip[aria-pressed=true]{background:#e5e5e5;color:#181818}
.dash-theme .dash-edit-actions .primary,.dash-theme #panel .primary{background:#e5e5e5;color:#181818}
.dash-theme .dash-reason{background:#3b2b1d;color:#ffc182}.dash-theme .dash-reason.due-today{background:#353120;color:#eadba1}.dash-theme .dash-quick{background:#353535}
.dash-theme .dash-aux-row{background:#262626;border:0;margin-top:7px;border-radius:14px;padding:10px 12px}.dash-theme .dash-aux-row input{accent-color:#e5e5e5}.dash-theme .dash-rail-group{grid-template-columns:repeat(3,minmax(0,1fr))}.dash-theme .dash-metric b{font-size:clamp(13px,3.8cqw,17px)}
.dash-theme #panel,.dash-theme #toast{color:#fafafa;background:#181818;border-color:#303030}.dash-theme #panel :is(.check,.pickrow,fieldset){border-color:#393939}.dash-theme #panel .close{background:#333;color:#fff}
.dash-progress{display:grid;gap:12px;margin-top:18px}.dash-progress-bars{height:92px;display:flex;align-items:end;gap:8px;padding:10px 0 0}.dash-progress-bars i{flex:1;background:#ffa626;border-radius:5px 5px 0 0}
@container(max-width:440px){.dash-theme .dash-section{padding:16px}.dash-theme .dash-section h2{font-size:19px}.dash-theme .dash-meter h2{font-size:24px}.dash-theme .dash-task-head{padding-inline:6px 9px}.dash-theme .dash-attention .dash-task-title{flex-basis:100%}}

.dash-theme .dash-chips{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
.dash-theme .dash-chips-compact{padding:0 12px 10px}.dash-theme .dash-chips-indent{padding-left:48px}
.dash-theme .dash-card:has(.dash-chips-compact) .dash-task-head{min-height:44px;padding-bottom:3px}
.dash-theme .dash-prop-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:5px 8px;min-height:27px;border:0;border-radius:8px;background:#353535;color:#ececec;font-size:12px;font-weight:600;text-align:left;line-height:1.28}
.dash-theme .dash-prop-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.dash-theme .dash-prop-chip .property-icon{width:13px;height:13px}
.dash-theme .dash-chips-compact .dash-prop-chip{font-size:11px;min-height:25px;padding:4px 7px}
.dash-theme button.dash-prop-chip:hover{filter:brightness(1.22)}
.dash-theme .dash-prop-tag{background:#293a34;color:#bcddcc}.dash-theme .dash-prop-goal{background:#393146;color:#e0caf3}
.dash-theme .dash-prop-priority{background:#3b3226;color:#ead4a6}.dash-theme .dash-prop-late{background:#422f29;color:#f5b5a3}
.dash-theme .dash-steps-box{margin:12px 0 0;background:#1a1a1a;border:1px solid #3b3b3b;border-radius:14px;padding:13px 14px}
.dash-steps-head{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#b9b9b9;font-size:12px}
.dash-steps-head h3{display:inline-flex;align-items:center;gap:7px;margin:0;color:#fafafa;font-size:16px;letter-spacing:-.02em}
.dash-steps-head .property-icon{width:16px;height:16px}
.dash-step-progress{display:block;width:100%;height:5px;margin:9px 0 7px;border:0;border-radius:3px;background:#3a3a3a;overflow:hidden;accent-color:#f6a844}
.dash-step-progress::-webkit-progress-bar{background:#3a3a3a}.dash-step-progress::-webkit-progress-value{background:#f6a844;border-radius:3px}.dash-step-progress::-moz-progress-bar{background:#f6a844}
.dash-theme .dash-steps-box .step-list{padding:0;margin:0}.dash-theme .dash-steps-box .step-row{min-height:40px;padding:0;border-bottom:1px solid #333;background:none;color:#eee;font-size:14px}.dash-theme .dash-steps-box .step-row label{min-height:40px;gap:9px}
.dash-theme .dash-steps-box .step-row input{width:17px;height:17px;accent-color:#e5e5e5;flex:none}.dash-theme .dash-steps-box .step-row input:checked+span{color:#aaa}
.dash-step-add{background:none;color:#ddd;padding:8px 0 0;font-size:13px;font-weight:650}
.dash-value-choice{display:flex;width:100%;justify-content:space-between;gap:10px;padding:10px 12px;margin:5px 0;background:#262626;color:#eee;border-radius:9px;text-align:left}
.dash-value-choice[aria-pressed=true]{background:#e5e5e5;color:#181818}
.dash-field-group{margin:0 0 12px;padding:4px 10px 9px;border-radius:12px}
.dash-theme .dash-steps-box .step-row label{border:0}.dash-theme .dash-steps-box .step-row{border-bottom-color:#333}

.dash-theme .dash-progress-display{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}
.dash-theme .dash-progress-display .dash-tinybar{width:37px;height:5px;margin:0}.dash-theme .dash-steps-head .dash-progress-display .dash-tinybar{width:60px;height:6px}
.dash-theme .dash-mini-ring{flex:none;width:15px;height:15px;border-radius:50%;background:conic-gradient(#f6a844 var(--fill),#505050 0);position:relative}
.dash-theme .dash-mini-ring:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#353535}
.dash-theme .dash-steps-head .dash-mini-ring{width:23px;height:23px}.dash-theme .dash-steps-head .dash-mini-ring:after{inset:3.5px;background:#1a1a1a}
.dash-theme .dash-steps-head{margin-bottom:6px}.dash-theme .dash-steps-indicator{display:flex;align-items:center;gap:6px;margin-left:auto}
.dash-theme .dash-step-mode{height:30px;width:33px;padding:0;border-radius:9px;background:#2d2d2d;color:#e5e5e5;font-size:17px;font-weight:650}
.dash-theme .dash-step-mode:hover{background:#404040}
.dash-theme .dash-value-choice .dash-choice-preview{display:flex;align-items:center;gap:8px;color:inherit}.dash-theme .dash-value-choice .dash-mini-ring:after{background:#262626}.dash-theme .dash-value-choice[aria-pressed=true] .dash-mini-ring:after{background:#e5e5e5}

.dash-theme .dash-steps-only{margin:0 12px 12px}.dash-theme .dash-steps-toggle{background:#39342d;color:#f4dfbe}
.dash-theme .dash-steps-toggle[aria-expanded=true]{background:#514335}.dash-theme .dash-steps-label{letter-spacing:.005em}
.dash-theme .dash-steps-chevron{width:5px;height:5px;flex:none;border:solid currentColor;border-width:0 1px 1px 0;transform:rotate(45deg);margin:0 2px 3px 1px}
.dash-theme .dash-steps-toggle[aria-expanded=true] .dash-steps-chevron{transform:rotate(225deg);margin:3px 2px 0 1px}
.dash-theme .dash-mode-option{min-height:37px;display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;align-items:center;padding:3px 5px}
.dash-mode-option input{margin:0;accent-color:#f6a844}.dash-mode-option .dash-progress-display{color:#dcdcdc}
.dash-theme .dash-finished>summary{padding:5px 0;min-height:28px;display:list-item}

.card-shell .kanban-plan-icon{display:inline-grid;place-items:center;min-width:34px;height:30px;padding:0;border:1px solid #dfe7dd;background:#f8faf7;color:#466451;border-radius:8px}
.card-shell .kanban-plan-icon .property-icon{width:16px;height:16px}.card-shell .kanban-plan-icon.is-planned{background:#deeedf;color:#285b3f;border-color:#cfe2d1}.card-shell .kanban-plan-icon:hover{background:#ecefea}
.board .card-shell[draggable=true] .card{-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.board.touch-moving{scroll-snap-type:none;cursor:grabbing}.board .lane.drag-target{background:#e0ebe0;outline:2px solid #80a78a;outline-offset:-2px}.board .touch-source{opacity:.42}
.touch-ghost{position:fixed;left:0;top:0;z-index:2000;pointer-events:none;background:#fff;color:#1f2c24;border:1px solid #bed3c0;border-radius:14px;padding:11px 15px;font-size:14px;font-weight:690;box-shadow:0 12px 30px #213c302b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#panel .task-detail .panelhead h2{overflow-wrap:anywhere;line-height:1.24;font-size:22px}
.task-rename{background:none;color:var(--muted);font-size:12px;padding:6px 0 11px;text-align:left}.task-rename:hover{text-decoration:underline}
.task-value-list{display:grid;gap:4px;padding-block:4px}
.task-value-row{display:grid;grid-template-columns:minmax(90px,36%) minmax(0,1fr) 10px;width:100%;gap:7px;align-items:center;text-align:left;padding:9px 10px;min-height:40px;background:#f4f6f2;border-radius:10px;font-size:14px}
button.task-value-row:hover{background:#e8eee6}.task-value-label{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:12px;min-width:0;overflow-wrap:anywhere}
.task-value-text{color:inherit;font-weight:650;overflow-wrap:anywhere;min-width:0}.task-value-text.is-empty,.task-value-arrow{color:var(--muted);font-weight:400}.task-value-arrow{justify-self:end}
.task-value-readonly{background:transparent}.task-note-value .task-value-row{grid-template-columns:minmax(0,1fr) 12px;align-items:start;margin-top:8px}
.task-note-value .task-value-text{grid-column:1;grid-row:2;white-space:pre-wrap;font-size:14px;font-weight:475}.task-note-value .task-value-arrow{grid-column:2;grid-row:1}
.task-detail-steps{margin-top:13px;border:1px solid var(--edge);border-radius:11px;padding:7px 10px 10px}
.task-option{display:flex;width:100%;justify-content:space-between;gap:8px;align-items:center;min-height:40px;padding:9px 11px;margin:5px 0;background:#f4f6f2;color:var(--ink);border-radius:10px;text-align:left}.task-option[aria-pressed=true]{background:#e0ede0;font-weight:700}
.dash-theme .task-value-row,.dash-theme .task-option{background:#262626;color:#f5f5f5}.dash-theme .task-value-row:hover,.dash-theme .task-option[aria-pressed=true]{background:#343434}.dash-theme .task-value-readonly{background:transparent}
@container(max-width:620px){.card-shell .kanban-plan-icon{min-width:38px;height:34px}}

.nav-glyph{display:block;width:19px;height:19px;flex:none}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.hero-title-row{display:flex;align-items:center;justify-content:space-between;gap:14px}.hero>div{flex:1;min-width:0}
.hero .hero-add{background:#1f2c24;color:white;display:grid;place-items:center;min-height:0;padding:0;width:42px;height:42px;border-radius:12px;flex:none}.hero-add .nav-glyph{width:23px;height:23px}
.tools .views,.tools .controls{width:auto;gap:4px;max-width:100%}.tools .views{overflow-x:auto}.tools .controls{background:#e8eae4;padding:4px;border-radius:12px}
.tools .nav-icon-button{position:relative;width:38px;height:36px;padding:0;display:grid;place-items:center;flex:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.tools .nav-icon-button.nav-has-setting:after{content:"";position:absolute;top:5px;right:5px;width:5px;height:5px;border-radius:50%;background:#39724e}
.tools .nav-icon-button:hover,.tools .nav-icon-button:focus-visible{background:#f8faf7}
.tools .nav-add-view{margin-left:3px}.tools .nav-icon-button[aria-pressed=true]{color:#2d573b;background:#fff}
.lanehead .lane-plus{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:transparent;color:var(--green);flex:none;margin-inline-start:auto;padding:0}
.lanehead .lane-plus .nav-glyph{width:17px;height:17px}.lanehead .lane-plus:hover{background:#f4f7f2}
.lane .laneadd{min-height:40px}.lane .laneadd:hover{background:#f0f3ed}
.nav-choice-set{margin:12px 0;border:1px solid var(--edge);border-radius:11px;padding:8px 10px 10px}
.nav-choice-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.nav-choice{position:relative;display:grid;place-items:center;height:38px;cursor:pointer}
.nav-choice input{appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;border:1px solid var(--edge);border-radius:8px;cursor:pointer;background:#f8faf7}
.nav-choice input:checked{border-color:#619173;background:#dcebdd}
.nav-choice>span[aria-hidden]{position:relative;pointer-events:none}
@container(max-width:620px){.hero .hero-add{width:39px;height:39px}.tools{justify-content:flex-start}.tools .nav-icon-button{width:34px;height:35px}.tools .views,.tools .controls{flex:none}.tools .controls{width:max-content}.lanehead .lane-plus{width:34px;height:33px}}

/* Same dark palette as the dashboard, without reusing its single-column layout. */
html.deeds-theme{color-scheme:dark;--bg:#0c0c0c;--ink:#fafafa;--muted:#a3a3a3;--edge:#303030;--green:#ededed;--white:#181818;--shade:#262626;--status-backlog:#919191;--status-ready:#eea654;--status-doing:#8bb9f7;--status-done:#92cba2;--nav-knob:#262626}
.deeds-theme body{background:var(--bg);font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.deeds-theme .stage,.deeds-theme .top{background:var(--bg)}.deeds-theme .top{border-color:#202020}
.deeds-theme .brand i,.deeds-theme .screens{background:var(--shade);color:#ddd}.deeds-theme .screens .chip{color:#aaa}.deeds-theme .screens .chip[aria-pressed=true]{background:var(--white);color:#fff}
.deeds-theme .stage.phone{box-shadow:0 0 0 1px #272727,0 0 35px #0007}
.deeds-theme .hero h1{font-size:clamp(35px,10cqw,46px);margin:5px 0 8px;line-height:1.04;font-weight:800;letter-spacing:-.05em}
.deeds-theme .eyebrow,.deeds-theme .sectionline{color:var(--muted)}.deeds-theme .eyebrow:before{display:none}
.deeds-theme .hero .hero-add{background:#e5e5e5;color:#181818;border-radius:50%}
.deeds-theme .tools :is(.views,.controls){background:var(--shade);border-radius:13px;--nav-knob:#262626}
.deeds-theme .tools .nav-icon-button{color:#bdbdbd}.deeds-theme .tools .nav-icon-button:hover,.deeds-theme .tools .nav-icon-button:focus-visible{background:#353535;color:#fafafa}
.deeds-theme .tools .nav-icon-button[aria-pressed=true]{color:#fafafa;background:#181818;box-shadow:0 1px 3px #ffffff18}
.deeds-theme .tools .nav-icon-button.nav-has-setting:after{background:#f6a844}
.deeds-theme :is(.lane,.tabwrap,.goal-card,.day-block){background:var(--white);border:1px solid var(--edge);border-radius:20px}
.deeds-theme .lane{padding:10px}.deeds-theme .lanehead{font-size:14px}.deeds-theme .lanehead .n{color:#c6c6c6;background:#292929;border-radius:20px;padding:1px 6px}
.deeds-theme .lanehead .lane-plus,.deeds-theme .lane .laneadd{color:#ddd}.deeds-theme .lanehead .lane-plus:hover,.deeds-theme .lane .laneadd:hover{background:#303030}
.deeds-theme .lane .laneadd{border:1px solid transparent}.deeds-theme .board .lane.drag-target{background:#241d16;outline-color:#d9893c}
.deeds-theme .card-shell,.deeds-theme .card-shell .card,.deeds-theme .goal-task{background:var(--shade);color:var(--ink);border-color:#343434;box-shadow:none}.deeds-theme .card-shell{border-radius:15px}
.deeds-theme .card-shell .card:hover,.deeds-theme .goal-task:hover{background:#303030}
.deeds-theme .card-shell .kanban-plan-icon{background:transparent;color:#b9b9b9;border-color:#404040}
.deeds-theme .card-shell .kanban-plan-icon:hover{background:#343434}.deeds-theme .card-shell .kanban-plan-icon.is-planned{background:#4b3723;border-color:#936332;color:#ffca89}
.deeds-theme .pill{background:#353535;color:#ececec}.deeds-theme .pill.tag{background:#293a34;color:#bcddcc}.deeds-theme .pill.goal-pill{background:#393146;color:#e0caf3}.deeds-theme .pill.late{background:#422f29;color:#f5b5a3}
.deeds-theme .dot{background:var(--status-backlog)}.deeds-theme .dot.tone1{background:var(--status-ready)}.deeds-theme .dot.tone2{background:var(--status-doing)}.deeds-theme .dot.tone3{background:var(--status-done)}
.deeds-theme :is(th,td){border-color:#303030}.deeds-theme :is(th,.group-row td){background:#262626;color:#d4d4d4}
.deeds-theme :is(.step-row,.check,.property-row,.pickrow){border-color:#3a3a3a}.deeds-theme input[type=checkbox]{accent-color:#e5e5e5}
.deeds-theme :is(.tool,.mini,.close){background:#2c2c2c;color:#ededed;border-color:#404040}.deeds-theme .tool.active{background:#e5e5e5;color:#181818;border-color:#e5e5e5}
.deeds-theme :is(.tool,.mini,.close):hover{filter:brightness(1.18)}.deeds-theme .danger{color:#f5b5a3}
.deeds-theme #panel{background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:0 18px 65px #000a}.deeds-theme #panel::backdrop{background:#0009}
.deeds-theme #panel :is(input:not([type=checkbox],[type=radio]),select,textarea){background:#262626;color:var(--ink);border-color:#484848}
.deeds-theme #panel .primary{background:#e5e5e5;color:#181818}
.deeds-theme .task-value-row,.deeds-theme .task-option{background:var(--shade);color:#f5f5f5}.deeds-theme .task-value-row:hover,.deeds-theme .task-option[aria-pressed=true]{background:#353535}.deeds-theme .task-value-readonly{background:transparent}
.deeds-theme .nav-choice input{background:#262626;border-color:#414141}.deeds-theme .nav-choice input:checked{background:#433224;border-color:#ce9152}
.deeds-theme .nav-choice input:checked+span{color:#ffcb8e}
.deeds-theme :is(button,input,select,textarea):focus-visible{outline-color:#e0a76e}
.deeds-theme .touch-ghost{background:#333;color:#fafafa;border-color:#ad753e;box-shadow:0 12px 30px #0009}
.deeds-theme #toast{background:#e5e5e5;color:#181818;border:1px solid #444}

.deeds-theme .kanban-step-toggle{display:inline-flex;align-items:center;gap:6px;min-height:29px;background:#3a332a;color:#f0d7b4;font-weight:650}
.deeds-theme .kanban-step-toggle:hover,.deeds-theme .kanban-step-toggle[aria-expanded=true]{background:#473c2e}
.deeds-theme .kanban-chevron{width:5px;height:5px;border:solid currentColor;border-width:0 1px 1px 0;transform:rotate(45deg);margin:0 2px 3px 1px}
.deeds-theme .kanban-step-toggle[aria-expanded=true] .kanban-chevron{transform:rotate(225deg);margin:3px 2px 0 1px}
.deeds-theme .kanban-steps{margin:0 8px 8px;border:1px solid #3b3b3b;border-radius:10px;background:#202020}
.deeds-theme .kanban-steps .step-list{padding:1px 7px}.deeds-theme .kanban-steps .step-row{border:0}.deeds-theme .kanban-steps .step-row+.step-row{border-top:1px solid #363636}
.deeds-theme .kanban-steps .step-row label{min-height:30px;gap:6px;overflow-wrap:anywhere}
.deeds-theme .dash-progress-display{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}
.deeds-theme .dash-progress-display .dash-tinybar{width:30px;height:5px;margin:0}
.deeds-theme .dash-mini-ring{flex:none;width:14px;height:14px;border-radius:50%;background:conic-gradient(#f6a844 var(--fill),#645748 0);position:relative}
.deeds-theme .dash-mini-ring:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#3a332a}
.kanban-step-settings{margin-bottom:13px}.kanban-step-settings .panelnote{margin:8px 0 3px}.kanban-step-settings .dash-mode-option input{accent-color:#f6a844}

.deeds-theme .kanban-note-preview{display:flex;align-items:flex-start;gap:6px;margin-top:8px;color:#b8b8b8;font-size:12px;line-height:1.35;min-width:0}
.deeds-theme .kanban-note-preview .property-icon{margin-top:1px;color:#9c9c9c}
.deeds-theme .kanban-note-preview-text{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;min-width:0;overflow:hidden;overflow-wrap:anywhere;white-space:pre-line}

.deeds-theme .task-note-preview-button{display:block;width:100%;text-align:left;padding:7px 11px 9px;background:transparent;border-top:1px solid #373737;color:var(--ink)}
.deeds-theme .task-note-preview-button:hover{background:#303030}.deeds-theme .task-note-preview-button .kanban-note-preview{margin:0}
.dash-theme .dash-bottom-note{display:flex;padding:7px 11px 10px}.dash-theme .dash-card-body .dash-bottom-note{padding:9px 0 0}.dash-theme .dash-bottom-note .dash-prop-notes{font-weight:500;max-width:100%}
.deeds-theme .goal-task-card{background:var(--shade);border:1px solid #343434;border-radius:12px;overflow:hidden;margin:6px 0}
.deeds-theme .goal-task-card .goal-task{margin:0;padding:9px 10px;font-weight:650}.deeds-theme .goal-step-action{margin:1px 8px 7px}

.board-fields-list{position:relative}.board-fields-list .property-row{min-height:42px}
.board-field-grip{width:26px;height:34px;flex:none;display:grid;place-items:center;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:grab;background:transparent;color:var(--muted);padding:0;border-radius:7px}
.board-field-grip:hover,.board-field-grip:focus-visible{background:#363636;color:#fafafa}.board-field-grip:active{cursor:grabbing}
.board-field-source{opacity:.48}.board-drop-before{box-shadow:0 -2px 0 #f6a844}.board-drop-end{box-shadow:0 2px 0 #f6a844}
.board-note-setting{margin-top:7px}.board-note-pinned{color:var(--muted);font-size:11px;margin-left:4px}
.tools{position:relative;display:flex;justify-content:space-between;flex-wrap:nowrap;width:max-content;max-width:100%;min-width:min(220px,100%);gap:8px}
.tools .views{flex:1 1 auto;min-width:0}
.tools .view-more{flex:0 0 42px;width:42px;height:42px;background:#282828;color:#f4f4f4;border-radius:13px;font-size:0}
.tools .view-more[aria-expanded=true]{background:#363636;color:#ffad57}
.tools .view-popover{position:absolute;z-index:10;right:0;top:calc(100% + 7px);display:grid;min-width:min(218px,100%);max-width:100%;padding:5px;background:#222;color:#f4f4f4;border:1px solid #424242;border-radius:13px;box-shadow:0 10px 24px #0008}
.tools .view-popover .nav-icon-button{display:flex;width:100%;height:auto;min-height:42px;align-items:center;gap:10px;padding:8px 26px 8px 12px;text-align:left;white-space:normal;overflow-wrap:anywhere}
.tools .view-popover .nav-glyph{flex:none}
.tools .view-popover .nav-has-setting:after{top:calc(50% - 2px);right:12px}
.view-popover hr{width:calc(100% - 16px);border:0;border-top:1px solid #444;margin:4px 8px}
.goal-controls{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}
html[data-integrated] dialog{position:fixed;inset:auto 0 auto;top:var(--editor-top,12px);max-height:var(--editor-height,75vh);margin:0 auto;border-radius:19px;overscroll-behavior:contain}
html[data-integrated] dialog[open]{overflow:hidden}
html[data-integrated] dialog form{display:flex;flex-direction:column;overflow:hidden;padding:0;max-height:var(--editor-height,75vh)}
html[data-integrated] dialog .panelhead{flex:none;padding:14px 16px 8px;margin:0}
html[data-integrated] dialog .panelbody{padding:4px 16px 9px;min-height:0;overflow-y:auto;overscroll-behavior:contain}
html[data-integrated] dialog .panelactions{flex:none;margin:0;padding:8px 16px 13px;border-top:1px solid var(--edge)}

html[data-integrated] .top,html[data-integrated] .eyebrow,
html[data-integrated=dashboard] .hero,html[data-integrated=dashboard] .foot{display:none}
html[data-integrated] .stage{min-height:0}
html[data-integrated] .page{padding-top:12px;padding-bottom:14px}
/* Mobile Shell menu sits beside the board's title and +. */
@media(max-width:620px){
 html[data-integrated=deeds] .page{padding-top:4px}
 html[data-integrated=deeds] .hero-title-row{padding-inline-end:52px;min-height:44px}
 /* The padding should scroll with the lanes, not mask a fixed left strip. */
 html[data-integrated=deeds] .board{margin-inline-start:-17px;padding-inline-start:17px;scroll-padding-inline:17px}
}
html[data-integrated=dashboard] body,html[data-integrated=dashboard] .stage{background:transparent}
html[data-integrated=dashboard] .page{padding:0;max-width:none}
html[data-integrated=dashboard] .dash-section:last-child{margin-bottom:0}
/* Host-selected light palette; keep the same layout and controls in both modes. */
html[data-theme=light]{
  color-scheme:light;--bg:#f7f7f7;--ink:#252525;--muted:#606060;--edge:#e1e1e1;
  --green:#323232;--white:#fff;--shade:#f5f5f5;--light-hover:#ebebeb;
  --light-accent:#905219;--light-warm:#faefe1;--light-warm-active:#f5e3cb;
  --status-backlog:#747474;--status-ready:#9c611c;--status-doing:#3c689a;--status-done:#39704b;
}
html.dash-theme[data-theme=light]{--bg:#fff}
[data-theme=light] :is(body,.stage,.top){background:var(--bg)}
html[data-integrated=dashboard][data-theme=light] :is(body,.stage){background:transparent}
[data-theme=light] .top{border-color:var(--edge)}
[data-theme=light] .stage.phone{box-shadow:0 0 0 1px var(--edge),0 0 35px #0001}
[data-theme=light] :is(.brand i,.screens,.dash-tabs){background:var(--shade);color:var(--ink)}
[data-theme=light] :is(.screens .chip,.dash-tabs button){color:var(--muted)}
[data-theme=light] :is(.screens .chip,.dash-tabs button)[aria-pressed=true]{background:var(--white);color:var(--ink);box-shadow:0 1px 3px #0002}
[data-theme=light] :is(button,input,select,textarea):focus-visible{outline-color:var(--light-accent)}
[data-theme=light] :is(.hero .hero-add,#panel .primary,.dash-edit-actions .primary,#toast){background:var(--green);color:#fff;border-color:var(--green)}
[data-theme=light] .tools :is(.views,.controls){background:#ececec}
[data-theme=light] .tools .nav-icon-button{color:var(--muted)}
[data-theme=light] .tools .nav-icon-button:is(:hover,:focus-visible){background:var(--light-hover);color:var(--ink)}
[data-theme=light] .tools .nav-icon-button[aria-pressed=true]{color:var(--ink);background:var(--white);box-shadow:0 1px 3px #0002}
[data-theme=light] .tools .nav-has-setting:after{background:var(--light-accent)}
[data-theme=light] .tools .view-more{background:#ececec;color:var(--ink)}
[data-theme=light] .tools .view-more[aria-expanded=true]{background:var(--light-warm);color:var(--light-accent)}
[data-theme=light] .tools .view-popover{background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:0 10px 24px #0002}
[data-theme=light] .view-popover hr{border-color:var(--edge)}
[data-theme=light] :is(.lane,.tabwrap,.goal-card,.day-block,.dash-section){background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:none}
[data-theme=light] .lanehead .n{color:var(--muted);background:var(--shade)}
[data-theme=light] :is(.lanehead .lane-plus,.lane .laneadd){color:var(--muted)}
[data-theme=light] :is(.lanehead .lane-plus,.lane .laneadd):hover{background:var(--light-hover)}
[data-theme=light] .board .lane.drag-target{background:var(--light-warm);outline-color:var(--light-accent)}
[data-theme=light] :is(.card-shell,.card-shell .card,.goal-task,.goal-task-card,.dash-card,.dash-card-body){background:var(--shade);color:var(--ink);border-color:var(--edge)}
[data-theme=light] :is(.card-shell .card,.goal-task,.task-note-preview-button):hover{background:var(--light-hover)}
[data-theme=light] .card-shell .kanban-plan-icon{background:transparent;color:var(--muted);border-color:#cfcfcf}
[data-theme=light] .card-shell .kanban-plan-icon:hover{background:var(--light-hover)}
[data-theme=light] .card-shell .kanban-plan-icon.is-planned{background:var(--light-warm);color:var(--light-accent);border-color:#d5a974}
[data-theme=light] :is(.pill,.dash-prop-chip){background:#e8e8e8;color:#414141}
[data-theme=light] :is(.pill.tag,.dash-prop-tag){background:#e0ede5;color:#2d5943}
[data-theme=light] :is(.pill.goal-pill,.dash-prop-goal){background:#ece4f5;color:#5a3f77}
[data-theme=light] .dash-prop-priority{background:#f5ecd8;color:#70501c}
[data-theme=light] :is(.pill.late,.dash-prop-late){background:#f8e6e1;color:#873a2b}
[data-theme=light] :is(th,td,.step-row,.check,.property-row,.pickrow,.task-note-preview-button){border-color:var(--edge)}
[data-theme=light] :is(th,.group-row td){background:var(--shade);color:var(--ink)}
[data-theme=light] :is(.tool,.mini,.close,.dash-quick,.dash-metric,.dash-picker-tabs .chip,.dash-moods .chip,.dash-step-mode,.dash-value-choice){background:var(--shade);color:var(--ink);border-color:var(--edge)}
[data-theme=light] :is(.tool,.mini,.close,.dash-step-mode,button.dash-prop-chip):hover{background:var(--light-hover);filter:none}
[data-theme=light] :is(.tool.active,.dash-value-choice[aria-pressed=true],.dash-picker-tabs .chip[aria-pressed=true],.dash-moods .chip[aria-pressed=true]){background:var(--green);color:#fff;border-color:var(--green)}
[data-theme=light] .danger{color:#93382b}
[data-theme=light] #panel{background:var(--white);color:var(--ink);border-color:var(--edge);box-shadow:0 18px 65px #0003}
[data-theme=light] #panel::backdrop{background:#0005}
[data-theme=light] :is(#panel,.dash-properties) :is(input:not([type=checkbox],[type=radio]),select,textarea){background:var(--shade);color:var(--ink);border-color:#cacaca}
[data-theme=light] #panel :is(.check,.pickrow,fieldset){border-color:var(--edge)}
[data-theme=light] :is(.task-value-row,.task-option){background:var(--shade);color:var(--ink)}
[data-theme=light] :is(.task-value-row:hover,.task-option[aria-pressed=true],.board-field-grip:hover,.board-field-grip:focus-visible){background:var(--light-hover);color:var(--ink)}
[data-theme=light] .task-value-readonly{background:transparent}
[data-theme=light] :is(input[type=checkbox],.dash-aux-row input){accent-color:var(--green)}
[data-theme=light] :is(.nav-choice input,.dash-check input){background:var(--white);border-color:#aaa}
[data-theme=light] .nav-choice input:checked{background:var(--light-warm);border-color:var(--light-accent)}
[data-theme=light] .nav-choice input:checked+span{color:var(--light-accent)}
[data-theme=light] .touch-ghost{background:var(--white);color:var(--ink);border-color:var(--light-accent);box-shadow:0 12px 30px #0003}
[data-theme=light] :is(.kanban-step-toggle,.dash-steps-toggle){background:var(--light-warm);color:#684115}
[data-theme=light] :is(.kanban-step-toggle,.dash-steps-toggle):is(:hover,[aria-expanded=true]){background:var(--light-warm-active)}
[data-theme=light] :is(.kanban-steps,.dash-steps-box){background:var(--white);border-color:var(--edge)}
[data-theme=light] :is(.kanban-steps .step-row+.step-row,.dash-steps-box .step-row){border-color:var(--edge);color:var(--ink)}
[data-theme=light] :is(.kanban-note-preview,.kanban-note-preview .property-icon,.dash-task-title small,.dash-steps-head,.dash-steps-box .step-row input:checked+span,.dash-clock,.dash-quote,.dash-mode-option .dash-progress-display){color:var(--muted)}
[data-theme=light] :is(.dash-task-title,.dash-steps-head h3,.dash-step-add,.dash-toolbar .tool){color:var(--ink)}
[data-theme=light] .dash-toolbar .primary{color:#fff}
[data-theme=light] .dash-toolbar .primary::before{background:var(--green)}
[data-theme=light] .dash-meter{background:#262626;color:#fff}
[data-theme=light] .dash-meter p{color:#ececec}
[data-theme=light] .dash-ring{background:conic-gradient(#ff9900 var(--percent),#777 0)}
[data-theme=light] .dash-ring span{background:#262626;color:#fff}
[data-theme=light] .dash-check input:checked{background:var(--green);border-color:var(--green)}
[data-theme=light] .dash-check input:checked::after{color:#fff}
[data-theme=light] .dash-reason{background:#ffeddc;color:#81491c}
[data-theme=light] .dash-reason.due-today{background:#f2f0db;color:#645921}
[data-theme=light] .dash-aux-row{background:var(--shade)}
[data-theme=light] .dash-step-progress{background:#e8dfd3}
[data-theme=light] .dash-step-progress::-webkit-progress-bar{background:#e8dfd3}
[data-theme=light] .dash-mini-ring{background:conic-gradient(#b77228 var(--fill),#d6c6b4 0)}
[data-theme=light] .dash-mini-ring::after{background:var(--light-warm)}
[data-theme=light] :is(.dash-steps-head,.dash-value-choice) .dash-mini-ring::after{background:var(--white)}
[data-theme=light] .dash-value-choice[aria-pressed=true] .dash-mini-ring::after{background:var(--green)}
.dash-add-anchor{position:relative;flex:none}
.dash-inline-picker{min-width:0;border-top:1px solid var(--edge);padding-top:8px}
.dash-inline-picker .tool[data-act=todayFromBoard]{width:100%;min-height:44px;text-align:left}
.dash-inline-picker .tool[data-act=todayFromBoard]::after{content:"＋";float:right}
.dash-inline-picker .tool[data-act=todayFromBoard][aria-expanded=true]::after{content:"−"}
.dash-inline-picker #dash-picker-content{min-width:0;padding:10px 0 0}
.dash-inline-picker #dash-picker-content :is(input[type=search],button.primary){font-size:16px}
.dash-inline-picker #dash-picker-content .pickrow input{width:17px;min-height:17px;flex:none}
.dash-title-edit,.dash-step-edit{display:inline-grid;flex:none;width:44px;min-height:44px;place-items:center;padding:0;background:transparent;color:inherit;border-radius:10px}
.dash-title-edit:hover,.dash-step-edit:hover{background:#8882}
.task-detail-steps .step-list{padding-inline:0}
.task-detail-steps .step-row label{min-width:0;min-height:44px;overflow-wrap:anywhere}
.task-detail-steps .step-row label input{flex:none}
.task-detail-steps .step-row .mini{flex:none}
.step-edit-error{color:inherit;font-weight:650}
.dash-theme .dash-steps-box .step-row label{flex:1;min-width:0;overflow-wrap:anywhere}
#panel :is(input:not([type=checkbox],[type=radio]),select,textarea){font-size:16px}
.dash-quick-form{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin:6px 0 12px;padding:12px;border:1px solid #414141;border-radius:13px;background:#1b1b1b;scroll-margin-block:14px}
.dash-quick-form[hidden]{display:none}
.dash-quick-form form{display:grid;gap:8px;padding:0}
.dash-quick-form label{font-size:13px;font-weight:650}
.dash-quick-form input{width:100%;min-height:44px;background:#232323;color:inherit;font-size:16px;border:1px solid #505050;border-radius:9px;padding:8px 11px}
.dash-quick-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.dash-quick-actions button{min-height:44px}
[data-theme=light] .dash-quick-form{background:#fffcf8;border-color:#dbcfc3}
[data-theme=light] .dash-quick-form input{background:#fffaf4;border-color:#cfc0b1}
.dash-quick-options{border-top:1px solid #414141;padding:3px 0}
.dash-quick-options summary{min-height:44px;padding:12px 1px;cursor:pointer;font-size:14px;font-weight:650}
.dash-quick-options summary span{margin-inline-start:5px;font-weight:400;opacity:.72}
.dash-quick-properties{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:7px 10px}
.dash-quick-properties .field{margin:0;min-width:0}
.dash-quick-properties :is(select,textarea){width:100%;min-height:44px;font-size:16px}
.dash-quick-properties input[type=checkbox]{width:auto;min-height:0}
.dash-quick-properties .field:has(textarea){grid-column:1/-1}
[data-theme=light] .dash-quick-options{border-color:#dbcfc3}
.dash-quick-form{
 color-scheme:dark;--quick-field:#232323;--quick-text:#f6f6f6;--quick-border:#555;--quick-muted:#aaa;
 --quick-action:#ededed;--quick-action-text:#171717;color:var(--quick-text)
}
[data-theme=light] .dash-quick-form{
 color-scheme:light;--quick-field:#fffaf4;--quick-text:#272220;--quick-border:#a89586;--quick-muted:#665d56;
 --quick-action:#272220;--quick-action-text:#fffaf4
}
.dash-today .dash-quick-form :is(input:not([type=checkbox]),select,textarea){
 color:var(--quick-text);background:var(--quick-field);border-color:var(--quick-border)
}
.dash-today .dash-quick-form :is(input,textarea)::placeholder{color:var(--quick-muted);opacity:1}
.dash-today .dash-quick-form select option{color:var(--quick-text);background:var(--quick-field)}
.dash-today .dash-quick-actions button.primary{color:var(--quick-action-text);background:var(--quick-action)}
.dash-today .dash-add-anchor button.primary{color:#181818}
[data-theme=light] .dash-today .dash-add-anchor button.primary{color:#fff}
.tools:has(#column-options:not([hidden])){display:grid;grid-template-columns:minmax(0,1fr) 42px 42px}
.tools #column-options{position:static;grid-column:1/-1;justify-self:end;width:min(100%,240px);min-width:0;max-height:min(65vh,420px);overflow:auto;overscroll-behavior:contain}
.column-option{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:5px 12px;border-radius:8px;cursor:pointer;overflow-wrap:anywhere}
.column-option:hover,.column-option:focus-within{background:color-mix(in srgb,currentColor 8%,transparent)}
.column-option input{width:18px;height:18px;flex-shrink:0;accent-color:#eaa353}
.card-shell[data-kanban-target=true]{outline:2px solid #e0a76e;outline-offset:-2px}
[data-theme=light] .card-shell[data-kanban-target=true]{outline-color:#915326}
/* Muted tints mark work status, not the tag or current-day badge. */
.deeds-theme .lane[data-lane="0"]{--lane-accent:#c8847d;--lane-label:#ecc0ba}
.deeds-theme .lane[data-lane="1"]{--lane-accent:#c7a962;--lane-label:#ebd5a5}
.deeds-theme .lane[data-lane="2"]{--lane-accent:#789cc6;--lane-label:#bfd3ec}
.deeds-theme .lane[data-lane="3"]{--lane-accent:#7ca489;--lane-label:#c4dfca}
.deeds-theme[data-theme=light] .lane[data-lane="0"]{--lane-accent:#ae5d54;--lane-label:#793a35}
.deeds-theme[data-theme=light] .lane[data-lane="1"]{--lane-accent:#a17a28;--lane-label:#6a501a}
.deeds-theme[data-theme=light] .lane[data-lane="2"]{--lane-accent:#547ea6;--lane-label:#345779}
.deeds-theme[data-theme=light] .lane[data-lane="3"]{--lane-accent:#599068;--lane-label:#326241}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]){
 background:color-mix(in srgb,var(--white),var(--lane-accent) 9%);
 border-color:color-mix(in srgb,var(--edge),var(--lane-accent) 36%);
}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .lanehead{color:var(--lane-label)}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .lanehead .dot{background:var(--lane-accent)}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .lanehead .n{
 background:color-mix(in srgb,var(--shade),var(--lane-accent) 18%);color:var(--lane-label);
}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) :is(.card-shell,.card-shell .card){
 background:color-mix(in srgb,var(--shade),var(--lane-accent) 12%);
}
.deeds-theme .board .lane:is([data-lane="0"],[data-lane="1"],[data-lane="2"],[data-lane="3"]) .card-shell .card:hover{
 background:color-mix(in srgb,var(--shade),var(--lane-accent) 19%);
}
.lane-archive .lanehead{color:var(--muted)}
</style>
<div id="stage" class="stage">
<header class="top"><div class="topin"><span class="brand"><i>Ш</i> Шатровы <span class="trail">/ Личное</span></span><nav class="screens" aria-label="Экраны макета"><button class="chip" id="nav-deeds" aria-pressed="true">Дела</button><button class="chip" id="nav-dash" aria-pressed="false">Дашборд</button></nav><button class="device" id="device" aria-pressed="false">▯ Вид с телефона</button></div></header>
<main class="page"><div class="hero"><div><div class="eyebrow">Личное пространство · макет</div><div class="hero-title-row"><h1>Дела</h1><button class="primary hero-add" type="button" data-act="new" aria-label="Новая задача">＋</button></div><p class="summary" id="summary"></p></div></div>
<div class="tools"><nav class="views" id="views" aria-label="Представления"></nav><button type="button" class="chip nav-icon-button view-more" id="column-eye" data-act="columneye" aria-controls="column-options" aria-expanded="false" aria-label="Видимость колонок" title="Видимость колонок" hidden></button><button type="button" class="chip nav-icon-button view-more" id="view-more" data-act="viewmore" aria-controls="view-options" aria-expanded="false" aria-label="Настройки вида" title="Настройки вида">+</button><div class="view-popover" id="view-options" role="group" aria-label="Настройки вида" hidden></div><div class="view-popover" id="column-options" role="group" aria-label="Видимость колонок" hidden></div></div>
<div class="goal-controls" id="controls" hidden></div>
<div class="sectionline"><span id="caption"></span><span class="mobilehint" id="hint"></span></div>
<div id="content"></div><footer class="foot">Приватный пилот. Без импорта из Notion.</footer></main></div>
<dialog id="panel" aria-labelledby="paneltitle"></dialog><div class="toast" id="toast" role="status" hidden></div>
<script>
let bridge,deedsNotify,editorViewport;
function setEditorViewport(data){
 if(!Number.isFinite(data.top)||!(data.height>0))return;
 editorViewport={top:data.top,height:data.height};
 document.documentElement.style.setProperty('--editor-top',Math.round(data.top+8)+'px');
 document.documentElement.style.setProperty('--editor-height',Math.max(100,Math.round(data.height-18))+'px');
}
addEventListener('message',e=>{
 if(e.source===parent&&e.data?.type==='deeds:host-viewport'&&document.documentElement.dataset.integrated==='dashboard')setEditorViewport(e.data);
});
const pilotStorage=(()=>{
 let state=null,started=false;
 addEventListener('message',e=>{
  if(started||e.source!==parent||e.data?.type!=='shatrovy:deeds:init'||!e.ports[0])return;
  started=true;bridge=e.ports[0];state=e.data.state&&Object.keys(e.data.state).length?JSON.stringify(e.data.state):null;
  document.documentElement.dataset.integrated=e.data.mode;
  document.documentElement.dataset.theme=e.data.dark?'dark':'light';
  bridge.onmessage=({data})=>{
   if(data.type==='deeds:state'){
    state=JSON.stringify(data.state);dispatchEvent(new StorageEvent('storage',{key:'shatrovy.deeds.mock.v2',newValue:state}));
   }
   if(data.type==='deeds:message')deedsNotify?.(data.text);
   if(data.type==='deeds:viewport'&&data.height>0){
    document.documentElement.style.setProperty('--editor-top',Math.round(data.top+8)+'px');
    document.documentElement.style.setProperty('--editor-height',Math.max(100,Math.round(data.height-18))+'px');
   }
   if(data.type==='deeds:theme')document.documentElement.dataset.theme=data.dark?'dark':'light';
  };
  runDeeds(e.data.mode, e.data.targetTask);
 });
 return {getItem:()=>state,setItem:(_,value)=>{
  if(value===state)return;const base=state?JSON.parse(state):{};state=value;
  bridge.postMessage({type:'deeds:save',base,next:JSON.parse(value)});
 }};
})();
function runDeeds(mode,targetTask){

const $=s=>document.querySelector(s), panel=$('#panel');
const canceledStatus=4;
const S=['Бэклог','В работу','В процессе','Сделано','Отменено'];
const isActive=t=>!t.archived&&t.status!==3&&t.status!==canceledStatus;
const baseTags=['Дом','Работа','Покупки','Личное'];
const tagOptions=()=>[...new Set([...baseTags,...tasks.map(t=>t.tag).filter(v=>typeof v==='string'&&v.trim())])].map(n=>[n,n]);
const fields={
 status:{name:'Статус',type:'status'},tag:{name:'Тег',type:'tag'},due:{name:'Срок',type:'date'},priority:{name:'Приоритет',type:'priority'},created:{name:'Создано',type:'date'},today:{name:'На сегодня',type:'boolean'}
};
const moscowDayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'});
const DAY_MS=24*60*60*1000;
const relDate=(d=0)=>moscowDayFormat.format(new Date(Date.now()+d*DAY_MS));
const fmt=v=>v?new Date(v+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'}).replace(/\\.$/,''):'';
let tasks=[
[1,'Навести порядок на полке',0,'Дом',null,'',0,false],
[2,'Собрать список книг на зиму',0,'Личное',null,'',0,false],
[3,'Выбрать лампу для стола',0,'Покупки',5,'Средний',0,false],
[4,'Собрать референсы для съёмки',1,'Работа',1,'Высокий',0,false],
[5,'Подобрать три примера света',1,'Работа',0,'Средний',4,false],
[6,'Заказать фильтры для воды',1,'Покупки',null,'',0,true],
[7,'Собрать черновик презентации',2,'Работа',0,'Высокий',0,false],
[8,'Обновить список вещей для поездки',2,'Личное',-1,'Средний',0,false],
[9,'Разобрать папку с документами',3,'Дом',-1,'',0,false],
[10,'Записать идеи на неделю',3,'Личное',-2,'',0,false],
].map(([id,title,status,tag,d,priority,parent,today],i)=>({id,title,status,tag,due:d==null?'':relDate(d),priority,parent,today,created:relDate(-14+i),notes:''}));
let view=0,phone=false, views=[
{name:'Канбан',layout:'board',group:'status',sort:'',filter:'',visible:['tag','due']},
{name:'Таблица',layout:'table',group:'',sort:'',filter:'',visible:['status','tag','due','priority','created']},
{name:'Сегодня',layout:'table',group:'',sort:'due',filter:'',today:true,visible:['status','tag','due']}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const get=(t,k)=>k==='goal'?(goals.find(g=>g.id===t.goal)?.title||''):k==='progress'?(steps(t).length?doneCount(t)+'/'+steps(t).length:''):k==='status'?S[t.status]:k==='parent'?(tasks.find(p=>p.id===t.parent)?.title||''):k==='today'?(t.planned===todayDate()?'Да':''):fields[k]?.type==='boolean'?(t[k]?'Да':''):t[k]??'';
const vs=()=>linkBoard??views[view];
function list(){let v=vs(),a=tasks.filter(t=>!t.archived&&(!v.filter||v.filter===t.tag)&&(!v.today||(isActive(t)&&(t.planned===todayDate()||(t.due&&t.due<=relDate())))));if(v.sort)a.sort((x,y)=>{const a=get(x,v.sort),b=get(y,v.sort);if(a===''||b==='')return a===''?(b===''?0:1):-1;const n=v.sort==='priority'?['Низкий','Средний','Высокий'].indexOf(b)-['Низкий','Средний','Высокий'].indexOf(a):String(a).localeCompare(String(b),'ru',{numeric:true});return v.desc?-n:n});return a}
function laneKey(v,name,status){return status!=null?String(status):JSON.stringify([v.group||'',name])}
function columnIsShown(v,key){
 return typeof v.laneVisibility?.[key]==='boolean'?v.laneVisibility[key]:(key!=='3'&&key!=='archive')||!!kanbanHistory;
}
function kanbanGroups(items,v,includeTarget){
 const target=includeTarget&&highlightedTask&&byId(highlightedTask);
 let cards=v.group==='status'||kanbanHistory?items:items.filter(t=>t.status!==3);
 if(target&&!target.archived&&!cards.some(t=>t.id===target.id))cards=[target,...cards];
 return [...groups(cards),['Архив',tasks.filter(t=>t.archived&&(!v.filter||v.filter===t.tag||t.id===target?.id)),'archive']];
}
function renderBoard(v=vs(),items=list(),boardX=$('.board')?.scrollLeft){
 const target=highlightedTask&&byId(highlightedTask);
 const lanes=kanbanGroups(items,v,true).filter(([name,cards,status])=>columnIsShown(v,laneKey(v,name,status))||cards.some(t=>t.id===target?.id));
 $('#content').innerHTML='<div class="board" id="kanban-board">'+(lanes.length?lanes.map(([name,arr,status],i)=>laneMarkup(name,arr,status,v,i)).join(''):'<p class="empty">Все колонки скрыты. Верни нужные через кнопку с глазом.</p>')+'</div>';
 if(boardX!=null)$('#kanban-board').scrollLeft=boardX;
 if(highlightedTask&&!revealedTask)revealKanbanTask();
}
function renderColumnOptions(v=vs()){
 $('#column-options').innerHTML=kanbanGroups(list(),v,false).map(([name,,status])=>{
  const key=laneKey(v,name,status);
  return '<label class="column-option"><span>'+esc(name)+'</span><input type="checkbox" data-lane-key="'+esc(key)+'" '+(columnIsShown(v,key)?'checked':'')+'></label>';
 }).join('');
}
function groups(a){const k=vs().group;if(!k)return [['Все дела',a,null]];
if(k==='status')return S.map((s,i)=>[s,a.filter(t=>t.status===i),i]);
const keys=[...new Set(a.map(t=>get(t,k)||'Без значения'))];return (keys.length?keys:['Без значения']).map(s=>[s,a.filter(t=>(get(t,k)||'Без значения')===s),null]);}
const icons={
 target:['Цель','<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="3"/><circle cx="8" cy="8" r=".65" fill="currentColor"/>'],
 tag:['Тег','<path d="M2 3h6l6 6-5 5-6-6z"/><circle cx="5.6" cy="5.8" r=".65" fill="currentColor"/>'],
 date:['Календарь','<rect x="2.5" y="4" width="11" height="9.5" rx="1.5"/><path d="M5 2.5v3m6-3v3M3 7h10"/>'],
 flag:['Флаг','<path d="M4 13.5v-11c3-2 4 2 8 0v6c-4 2-5-2-8 0"/>'],
 clock:['Часы','<circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/>'],
 check:['Галочка','<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5 8 2 2 4-4"/>'],
 steps:['Список шагов','<path d="m2 5 1 1 2-2m-3 6 1 1 2-2m2-4h7m-7 5h7"/>'],
 text:['Текст','<path d="M2.5 4h11m-11 4h11m-11 4H10"/>'],
 number:['Число','<path d="m6 2.5-2 11m7-11-2 11m-6-7.5h11m-12 4h11"/>'],
 folder:['Папка','<path d="M2 5a1 1 0 0 1 1-1h4l1.5 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>'],
 person:['Человек','<circle cx="8" cy="5.1" r="2.6"/><path d="M3 13v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1"/>'],
 star:['Звезда','<path d="m8 2 1.8 3.7 4.2.6-3 2.9.7 4.2L8 11.5l-3.7 1.9.7-4.2-3-2.9 4.2-.6z"/>'],
};
const fieldGlyph={goal:'target',tag:'tag',due:'date',priority:'flag',created:'clock',today:'check',progress:'steps',notes:'text'};
function propertyIcon(k){const f=fields[k];return f?.icon||fieldGlyph[k]||({date:'date',number:'number',boolean:'check'}[f?.type]||'text')}
function glyph(k,icon=propertyIcon(k)){if(!Object.hasOwn(icons,icon))icon='text';return '<svg class="property-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" data-icon="'+icon+'">'+(icons[icon]||icons.text)[1]+'</svg>'}
function pill(t,k){const v=get(t,k), f=fields[k];if(v==='')return '';if(k==='status')return '<span class="pill" data-property="status" title="'+esc(f.name)+'"><i class="dot tone'+t.status+'"></i>'+esc(v)+'</span>';const str=f.type==='date'?fmt(v):f.type==='boolean'?f.name:v;return '<span data-property="'+k+'" title="'+esc(f.name)+'" class="pill '+(k==='tag'?'tag':k==='goal'?'goal-pill':k==='due'&&v<relDate()&&t.status!==3?'late':'')+'">'+glyph(k)+esc(str)+'</span>'}
function render(save=true){const boardX=$('.board')?.scrollLeft;document.documentElement.classList.toggle('dash-theme',screen==='dashboard');document.documentElement.classList.toggle('deeds-theme',screen==='deeds');if(save)persist();const a=list(),v=vs();
 if(screen==='dashboard')reportCalendarTasks();
 $('#summary').textContent=tasks.filter(isActive).length+' открытых · '+tasks.filter(t=>isActive(t)&&t.status===2).length+' в процессе';
 setViewOptions(false);
 const eye=$('#column-eye'),option=$('#column-options'),focused=document.activeElement?.dataset.laneKey,optionY=option.scrollTop;
 eye.hidden=screen!=='deeds'||goalsMode||v.layout!=='board';eye.innerHTML=navIcon('eye');
 if(!save&&!eye.hidden&&!option.hidden){
  renderColumnOptions(v);option.scrollTop=optionY;
  if(focused!==undefined)[...option.querySelectorAll('input')].find(input=>input.dataset.laneKey===focused)?.focus({preventScroll:true});
 }else setColumnOptions(false);
 $('#controls').hidden=true;$('#controls').replaceChildren();$('#view-more').innerHTML=navIcon('plus');
 $('#views').innerHTML=tabMarkup();$('#views').hidden=screen==='dashboard';
 $('#nav-dash').setAttribute('aria-pressed',String(screen==='dashboard'));
 $('#nav-deeds').setAttribute('aria-pressed',String(screen!=='dashboard'));
 const h=$('.hero h1'),action=$('.hero button');
 h.textContent=screen==='dashboard'?'Мой дашборд':goalsMode?'Цели':'Дела';
 action.dataset.act=screen==='dashboard'?'picker':goalsMode?'addgoal':'new';
 const addLabel=goalsMode?'Новая цель':'Новая задача';action.innerHTML=navIcon('plus');action.title=addLabel;action.setAttribute('aria-label',addLabel);
 if(screen==='dashboard'){
  $('#summary').textContent=new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});$('#controls').innerHTML='';$('#caption').textContent='';$('#hint').textContent='';
  $('.tools').hidden=true;action.hidden=true;const draft=$('#dash-composer');
  const keepDraft=draft&&!draft.hidden,focused=keepDraft&&draft.contains(document.activeElement)?document.activeElement:null;
  $('#content').innerHTML=dashboardMarkup();
  if(keepDraft){$('#dash-composer').replaceWith(draft);$('[data-act=addTodayMenu]').setAttribute('aria-expanded','true');focused?.focus({preventScroll:true});$('#dash-picker-content').onDashPickerRefresh?.()}const f=$('#finished-day');if(f)f.ontoggle=e=>{if(completedOpen!==e.currentTarget.open){completedOpen=e.currentTarget.open;persist()}};return
 }
 $('.tools').hidden=false;action.hidden=false;
 const config=goalsMode?'':[['filter',v.filter],['sort',v.sort],['group',v.group],['fields',false]].map(([k,on])=>navButton(k,k,null,null,!!on,true)).join('')+'<hr>';
 $('#view-options').innerHTML=config+viewMenuButton('addview','plus','Новое представление')+viewMenuButton('taborder','order','Порядок вкладок')+(goalsMode?'':viewMenuButton('history','group','Архив задач'));
 $('#caption').textContent='Задач: '+a.length+(v.today?' · Сегодня и просроченные':'');$('#hint').textContent=v.layout==='board'?'Листай колонки →':'Листай таблицу →';
 if(goalsMode){
 $('#summary').textContent='Фокус и прогресс по задачам';
 $('#controls').hidden=false;$('#controls').innerHTML='<button class="tool '+(goalBucket==='active'?'active':'')+'" data-act="goalactive">Активные · '+goals.filter(g=>!g.closed).length+'</button><button class="tool '+(goalBucket==='closed'?'active':'')+'" data-act="goalclosed">Завершённые · '+goals.filter(g=>g.closed).length+'</button>';
 $('#caption').textContent='';$('#hint').textContent='';$('#content').innerHTML=goalMarkup();return
 }
 if(v.layout==='board')renderBoard(v,a,boardX);
 else $('#content').innerHTML='<div class="tabwrap"><table><thead><tr><th>Название</th>'+v.visible.map(k=>'<th>'+esc(fields[k].name)+'</th>').join('')+'</tr></thead><tbody>'+groups(a).map(([name,arr])=>(v.group?'<tr class="group-row"><td colspan="'+(v.visible.length+1)+'">'+esc(name)+' · '+arr.length+'</td></tr>':'')+arr.map(t=>'<tr><td><button class="rowopen" data-act="task" data-id="'+t.id+'">'+(t.parent?'↳ ':'')+esc(t.title)+'</button>'+(t.parent?'<span class="parent">'+esc(get(t,'parent'))+'</span>':'')+'</td>'+v.visible.map(k=>'<td>'+(pill(t,k)||'<span aria-label="Пусто">·</span>')+'</td>').join('')+'</tr>').join('')).join('')+'</tbody></table>'+(a.length?'':'<div class="empty">Нет задач под этим фильтром.</div>')+'</div>';

}
const opts=(a,value)=>a.map(([k,n])=>'<option value="'+esc(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+esc(n)+'</option>').join('');
const sel=(n,items,value)=>'<select name="'+n+'">'+opts(items,value)+'</select>';
const field=(name,body)=>'<label class="field">'+esc(name)+body+'</label>';
const inputs=(n,value='',type='text',extra='')=>'<input name="'+n+'" type="'+type+'" '+extra+' value="'+esc(value)+'">';
const check=(n,name,c)=>'<label class="check">'+esc(name)+'<input type="checkbox" name="'+n+'" '+(c?'checked':'')+'></label>';
const fopts=()=>Object.entries(fields).map(([k,f])=>[k,f.name]);
let timer;function say(t){const a=$('#toast');a.textContent=t;a.hidden=false;clearTimeout(timer);timer=setTimeout(()=>a.hidden=true,2200)}
function show(title,note,html,label,save){panel.oncancel=null;panel.classList.toggle('phonepanel',phone||window.innerWidth<=620);panel.innerHTML='<form><div class="panelhead"><h2 id="paneltitle">'+esc(title)+'</h2><button class="close" type="button" aria-label="Закрыть">×</button></div><div class="panelbody">'+(note?'<p class="panelnote">'+esc(note)+'</p>':'')+html+'</div><div class="panelactions"><button type="button" class="tool cancel">Отмена</button><button type="submit" class="primary">'+esc(label)+'</button></div></form>';panel.querySelectorAll('.close,.cancel').forEach(b=>b.onclick=()=>panel.close());panel.querySelector('form').onsubmit=e=>{e.preventDefault();if(save(new FormData(e.target))===false)return;if(panel.open)panel.close();render()};if(!panel.open)panel.showModal();panel.querySelectorAll('textarea').forEach(el=>{growNote(el);el.addEventListener('input',()=>growNote(el))})}
const goals=[{id:1,title:'Запустить фотобота',closed:false},{id:2,title:'Подготовиться к поездке',closed:false}];
tasks[3].title='Подготовить референсы для съёмки';tasks[3].goal=1;
tasks[6].title='Собрать первый урок';tasks[6].goal=1;
tasks[7].goal=2;
// A former sample subtask becomes an actual step, not a separate card.
tasks=tasks.filter(t=>t.id!==5);
tasks.find(t=>t.id===7).steps=[
 {id:101,title:'Написать план',done:true},
 {id:102,title:'Снять примеры',done:true},
 {id:103,title:'Собрать урок',done:false}
];
tasks.find(t=>t.id===4).steps=[{id:104,title:'Подобрать три примера света',done:false}];
fields.goal={name:'Цель',type:'goal'};
fields.progress={name:'Шаги',type:'progress'};
const baseFieldKeys=['tag','due','priority','today','goal','notes'];
const fieldTypes={text:'Текст',date:'Дата',number:'Число',boolean:'Флажок'};
let template={visible:['tag','due','priority','today','goal','notes'],values:{}};
let goalsMode=false;
let moving=null, movingStep=null;
const storageKey='shatrovy.deeds.mock.v2';
try{const d=JSON.parse(pilotStorage.getItem(storageKey)||'null');if(Array.isArray(d?.tasks)&&Array.isArray(d.views)){tasks=d.tasks;views=d.views;goals.splice(0,goals.length,...d.goals);Object.assign(fields,d.fields);template=d.template;view=Math.max(0,Math.min(d.view||0,views.length-1))}else{views[0].visible.push('goal','progress');views[1].visible.push('goal','progress')}}catch{}
// The planning date changes at 07:00 Moscow time. Actual calendar dates still
// change at midnight; rolling the plan forward never changes the stored deadline.
const todayDate=()=>moscowDayFormat.format(new Date(Date.now()-7*60*60*1000));
const initialTabOrder=()=>['goals',...views.map((_,i)=>'v'+i)];
let orderedTabs=initialTabOrder(),screen=mode,goalBucket='active',boardOrigin='0';
let highlightedTask=mode==='deeds'&&Number.isSafeInteger(targetTask)&&targetTask>0?targetTask:null;
let revealedTask=false,kanbanHistory,linkBoard=null;
let taskBaseline=new Map(), editorDraft=null;
const clone=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
function normalizeTask(t){
 if(t.planned===undefined)t.planned=t.today?todayDate():'';
 t.today=t.planned===todayDate();
 return t;
}
tasks.forEach(normalizeTask);
const readStored=()=>{try{return JSON.parse(pilotStorage.getItem(storageKey)||'null')}catch{return null}};
const archive=readStored();kanbanHistory=archive?.kanbanHistory===true?true:archive?.kanbanHistory===false?false:undefined;if(Array.isArray(archive?.tabOrder)){const valid=initialTabOrder();orderedTabs=[...new Set(archive.tabOrder.filter(x=>valid.includes(x)))];valid.forEach(x=>{if(!orderedTabs.includes(x))orderedTabs.push(x)})}

function readLatestTasks(){return (readStored()?.tasks||[]).map(normalizeTask)}
function liveTask(id){return readLatestTasks().find(t=>t.id===id)||byId(id)}
function nextId(){const a=crypto.getRandomValues(new Uint32Array(2));return (a[0]&0xffff)*4294967296+a[1]}
function trackBase(){taskBaseline=new Map(tasks.map(t=>[t.id,clone(t)]))}
trackBase();
function absorb(arr){for(const x of arr){const t=byId(x.id);if(t){Object.keys(t).filter(k=>!(k in x)).forEach(k=>delete t[k]);Object.assign(t,x)}else tasks.push(x)}}
function persist(){
 try{
  const side=readStored(),latest=(side?.tasks||[]).map(normalizeTask);
  const remote=new Map(latest.map(x=>[x.id,x]));
  for(const t of tasks){const base=taskBaseline.get(t.id),there=remote.get(t.id);if(!base||!there){remote.set(t.id,normalizeTask(clone(t)));continue}
    const mix={...there};for(const k of new Set([...Object.keys(t),...Object.keys(base)]))if(!same(t[k],base[k])){if(t[k]===undefined)delete mix[k];else mix[k]=t[k]}
    remote.set(t.id,normalizeTask(mix));
  }
  absorb([...remote.values()]);trackBase();
  const data=JSON.stringify({tasks,views,fields,goals,template,view,tabOrder:orderedTabs,navOptions,goalStepsClosed:[...goalStepsClosed],dashVisible,dashCompact,dashTodayMode,dashStepsClosed:[...dashStepsClosed],dashFinishedOpen:completedOpen,kanbanHistory});
  if(data!==pilotStorage.getItem(storageKey))pilotStorage.setItem(storageKey,data);
 }catch{}
}
window.addEventListener('storage',e=>{if(e.key!==storageKey||!e.newValue)return;const d=readStored();if(!d?.tasks)return;absorb(d.tasks.map(normalizeTask));trackBase();if(Array.isArray(d.views)){views=d.views;view=Math.max(0,Math.min(view,views.length-1))}
 if(d.fields&&typeof d.fields==='object'){Object.keys(fields).filter(k=>!(k in d.fields)).forEach(k=>delete fields[k]);Object.assign(fields,d.fields)}
 if(Array.isArray(d.goals))goals.splice(0,goals.length,...d.goals);
 if(d.template)template=d.template;if(Array.isArray(d.tabOrder))orderedTabs=d.tabOrder;
 navOptions=d.navOptions??{};dashVisible=d.dashVisible??dashVisible;dashCompact=d.dashCompact??dashCompact;
 if(Object.hasOwn(dashStepModes,d.dashTodayMode))dashTodayMode=d.dashTodayMode;
 completedOpen=d.dashFinishedOpen!==false;
 kanbanHistory=d.kanbanHistory;
 if(Array.isArray(d.dashStepsClosed)){dashStepsClosed.clear();d.dashStepsClosed.forEach(id=>dashStepsClosed.add(id))}
 if(Array.isArray(d.goalStepsClosed)){goalStepsClosed.clear();d.goalStepsClosed.forEach(id=>goalStepsClosed.add(id))}
 render(false)});
function materialize(id){const l=liveTask(id);if(l){absorb([clone(l)]);taskBaseline.set(id,clone(l))}return byId(id)}
const calendarLink=value=>typeof value==='string'&&/^https:\\/\\/calendar\\.google\\.com\\//.test(value)?value:'';
function calendarCardId(value){
 // The ordinary task generator uses at most 48 bits. Reserve a separate range
 // for calendar events so two windows derive the same card id for the same event.
 let a=2166136261,b=1376312589;
 for(let i=0;i<value.length;i++){
  const c=value.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,1597334677);
 }
 return 2**48+(a&0x7ffff)*2**32+(b>>>0);
}
function reportCalendarTasks(){
 parent.postMessage({type:'deeds:calendar-state',tasks:tasks.filter(t=>t.calendarEventId).map(t=>({
  eventId:t.calendarEventId,planned:!t.archived&&t.status!==canceledStatus&&t.planned===todayDate(),done:t.status===3,inactive:t.archived?'archived':t.status===canceledStatus?'canceled':''
 }))},'*');
}
if(mode==='dashboard')addEventListener('message',e=>{
 if(e.source!==parent||e.data?.type!=='deeds:calendar-event')return;
 const event=e.data.event;
 if(!event||typeof event.id!=='string'||!event.id||event.id.length>1024||
    typeof event.title!=='string'||!event.title.trim())return;
 const id=calendarCardId(event.id);
 const old=(readLatestTasks().find(t=>t.calendarEventId===event.id)||tasks.find(t=>t.calendarEventId===event.id));
 if(old){
  const task=materialize(old.id);
  if(isActive(task)&&task.planned!==todayDate())setPlan(task,true);
  else taskDetails(task);
  return;
 }
 if(byId(id)||readLatestTasks().some(t=>t.id===id)){say('Не удалось связать событие с задачей');return}
 tasks.push({id,title:event.title.trim().slice(0,240),status:1,tag:'',due:'',priority:'',parent:0,
  planned:todayDate(),today:true,created:relDate(),notes:'',steps:[],calendarEventId:event.id,
  calendarTime:typeof event.time==='string'?event.time.slice(0,80):'',calendarUrl:calendarLink(event.url)});
 persist();render(false);say('Событие добавлено в план и на доску');
});
function setPlan(t,v){if(v&&!isActive(t))return;t.planned=v?todayDate():'';t.today=!!v;persist();render(false);say(v?'В плане на сегодня. Статус и срок не изменились.':'Убрано из плана. Задача осталась на доске.')}
function updateDone(t,before){if(t.status===3&&before!==3)t.completed=todayDate();else if(t.status!==3)t.completed=''}
function fieldValue(k,t){return k==='today'?t.planned===todayDate():fields[k]?.type==='boolean'?!!t[k]:k==='goal'?+t[k]||0:(t[k]??'')}
function applyEdit(id,patch,base){const latest=liveTask(id);if(!latest)return;
 const conflicts=Object.keys(patch).filter(k=>!same(fieldValue(k,latest),fieldValue(k,base))&&!same(fieldValue(k,latest),patch[k]));
 if(conflicts.length){const rows=conflicts.map(k=>'<fieldset><legend>'+esc(k==='title'?'Название':k==='notes'?'Заметка':fields[k]?.name||k)+'</legend>'+
  '<label class="version"><input type="radio" name="keep_'+k+'" value="live" checked><span><b>Сохранённая версия</b><br>'+esc(pretty(k,fieldValue(k,latest)))+'</span></label>'+
  '<label class="version"><input type="radio" name="keep_'+k+'" value="mine"><span><b>Моя правка</b><br>'+esc(pretty(k,patch[k]))+'</span></label></fieldset>').join('');
  show('Есть две версии','Пока карточка была открыта, эти поля изменились. Выбери, что сохранить.',rows,'Сохранить выбор',d=>{
    const chosen={...patch};conflicts.forEach(k=>{if(d.get('keep_'+k)==='live')delete chosen[k]});return applyEdit(id,chosen,latest);
  });return false
 }
 const t=materialize(id), out={...patch};
 if('today'in out){if(out.today&&!isActive(t))return false;out.planned=out.today?todayDate():''}
 if('status'in out){const status=out.status;delete out.status;if(status!==t.status)return statusMove(t,status,out)}
 Object.assign(t,out);persist();say('Задача обновлена');
}
function pretty(k,v){if(k==='status')return S[v];if(k==='goal')return goals.find(g=>g.id===v)?.title||'Без цели';return typeof v==='boolean'?(v?'Да':'Нет'):v||'Пусто'}
function growNote(el){el.style.height='auto';el.style.height=Math.max(86,el.scrollHeight+2)+'px'}
function collectDraft(){if(!editorDraft||!panel.open)return null;const form=panel.querySelector('form');if(!form?.elements.title)return null;const d=new FormData(form),out={};for(const k of editorDraft.keys){const v=k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'||k==='status'?+d.get(k):d.get(k);if(!same(v,fieldValue(k,editorDraft.base)))out[k]=v}return {out,base:editorDraft.base}}
function restoreDraft(t,draft){task(t,draft)}

const navIcons={
 target:['Цель','<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="3.5"/><circle cx="10" cy="10" r=".7" fill="currentColor"/>'],
 board:['Канбан','<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M8 4v12m4-12v12"/>'],
 table:['Таблица','<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14M3 12h14M9 4v12"/>'],
 today:['Календарь','<rect x="3" y="5" width="14" height="12" rx="2"/><path d="M6.5 3.2v4m7-4v4M3 9h14m-9 4 1.4 1.4 3-3"/>'],
 filter:['Фильтр','<path d="M3 5h14l-5.8 6.4v4.1l-2.4 1.3v-5.4Z"/>'],
 sort:['Сортировка','<path d="M6 4v12M3.3 13.3 6 16l2.7-2.7M13 5h4m-4 4h3m-3 4h2"/>'],
 group:['Группы','<rect x="3" y="4" width="6" height="4" rx="1"/><rect x="11" y="12" width="6" height="4" rx="1"/><path d="M6 8v6h5m5-9h-4"/>'],
 fields:['Поля','<path d="M4 5h12m-12 5h12m-12 5h12"/><circle cx="7" cy="5" r="1.5" fill="var(--nav-knob,#f4f6f2)"/><circle cx="13" cy="10" r="1.5" fill="var(--nav-knob,#f4f6f2)"/><circle cx="9" cy="15" r="1.5" fill="var(--nav-knob,#f4f6f2)"/>'],
 folder:['Папка','<path d="M3 6h6l1.5 1.6H16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>'],
 star:['Звезда','<path d="m10 3 2.2 4.5 5 .7-3.6 3.6.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.6 5-.7z"/>'],
 pin:['Закладка','<path d="M6 3h8v14l-4-3-4 3z"/>'],
 clock:['Часы','<circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>'],
 eye:['Видимость колонок','<path d="M2 10s2.9-5 8-5 8 5 8 5-2.9 5-8 5-8-5-8-5Z"/><circle cx="10" cy="10" r="2.15"/>'],
 plus:['Плюс','<path d="M4 10h12m-6-6v12"/>'],
 edit:['Редактировать','<path d="m3.5 13.8-1 3.7 3.7-1 9.5-9.5-2.7-2.7-9.5 9.5zm8.3-8.3 2.7 2.7M13 4.3l1.5-1.5 2.7 2.7L15.7 7"/>'],
 order:['Порядок','<path d="M6 16V4M3.5 6.5 6 4l2.5 2.5M14 4v12m-2.5-2.5L14 16l2.5-2.5"/>']
};
const navTools={filter:'Фильтр',sort:'Сортировка',group:'Группы',fields:'Поля вида'};
let navOptions=archive?.navOptions??{};
function navIcon(k){return '<svg class="nav-glyph" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(navIcons[k]||navIcons.fields)[1]+'</svg>'}
function navMeta(k){
 const v=k[0]==='v'?views[+k.slice(1)]:null;
 const base=k==='goals'?['Цели','target']:v?[v.name,v.today?'today':v.layout==='board'?'board':'table']:[navTools[k]||'',k];
 return {name:navOptions[k]?.name||base[0],icon:navOptions[k]?.icon||base[1],defaultIcon:base[1]};
}
function navButton(key,action,id,pressed,on=false,withText=false){
 const meta=navMeta(key);
 return '<button type="button" class="chip nav-icon-button '+(on?'nav-has-setting':'')+'" data-nav-edit="'+key+'" data-act="'+action+'" '+(id==null?'':'data-id="'+id+'" ')+'aria-label="'+esc(meta.name)+'" title="'+esc(meta.name)+'" '+(pressed==null?'':'aria-pressed="'+pressed+'"')+' >'+navIcon(meta.icon)+(withText?'<span>'+esc(meta.name)+'</span>':'')+'</button>';
}
function tabMarkup(){const live=initialTabOrder();orderedTabs=orderedTabs.filter(k=>live.includes(k));live.forEach(k=>{if(!orderedTabs.includes(k))orderedTabs.push(k)});
 return orderedTabs.map(k=>k==='goals'?navButton(k,'goals',null,goalsMode):navButton(k,'view',+k.slice(1),!goalsMode&&view===+k.slice(1))).join('');
}
function viewMenuButton(action,icon,label){
 return '<button type="button" class="chip nav-icon-button" data-act="'+action+'">'+navIcon(icon)+'<span>'+label+'</span></button>';
}
function setViewOptions(open,restoreFocus=false){
 $('#view-options').hidden=!open;
 $('#view-more').setAttribute('aria-expanded',String(open));
 if(restoreFocus)$('#view-more').focus({preventScroll:true});
}
function setColumnOptions(open,restoreFocus=false){
 $('#column-options').hidden=!open;
 $('#column-eye').setAttribute('aria-expanded',String(open));
 if(open){setViewOptions(false);renderColumnOptions()}
 if(restoreFocus)$('#column-eye').focus({preventScroll:true});
}
document.addEventListener('pointerdown',e=>{
 if(!$('#view-options').hidden&&!e.target.closest('#view-more,#view-options'))setViewOptions(false);
 if(!$('#column-options').hidden&&!e.target.closest('#column-eye,#column-options'))setColumnOptions(false);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!$('#column-options').hidden){e.preventDefault();setColumnOptions(false,true)}
 else if(!$('#view-options').hidden){e.preventDefault();setViewOptions(false,true)}
});
$('#column-options').addEventListener('change',e=>{
 const key=e.target.dataset.laneKey;
 if(key===undefined)return;
 const v=vs();
 v.laneVisibility={...v.laneVisibility,[key]:e.target.checked};
 highlightedTask=null;
 if(!linkBoard)persist();renderBoard(v);
});
function editNav(k){
 const meta=navMeta(k);if(!meta.name)return;
 if(!$('#view-options').hidden)setViewOptions(false,true);
 show('Настроить иконку','Название видно в подсказке. Действие кнопки не меняется.',
 field('Название',inputs('navName',meta.name,'text','required maxlength="28"'))+
 '<fieldset class="nav-choice-set"><legend>Иконка</legend><div class="nav-choice-grid">'+Object.entries(navIcons).filter(([id])=>!['plus','order'].includes(id)).map(([id,[label]])=>'<label class="nav-choice" title="'+label+'"><input type="radio" name="navIcon" value="'+id+'" '+(meta.icon===id?'checked':'')+'><span aria-hidden="true">'+navIcon(id)+'</span><span class="sr-only">'+label+'</span></label>').join('')+'</div></fieldset>',
 'Готово',d=>{const name=d.get('navName').trim();if(!name){say('Введи название');return false}if(k[0]==='v'){views[+k.slice(1)].name=name;navOptions[k]={icon:d.get('navIcon')||meta.defaultIcon}}else navOptions[k]={name,icon:d.get('navIcon')||meta.defaultIcon};persist()});
}
let navHold=null,navSuppress=null;
function clearNavHold(){if(navHold){clearTimeout(navHold.timer);navHold=null}}
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-nav-edit]');if(!b||e.button!==0)return;
 clearNavHold();
 const g={id:e.pointerId,x:e.clientX,y:e.clientY,key:b.dataset.navEdit};
 navHold=g;g.timer=setTimeout(()=>{if(navHold!==g)return;navSuppress={key:g.key,until:Date.now()+1000};editNav(g.key);clearNavHold()},520);
});
document.addEventListener('pointermove',e=>{if(navHold&&e.pointerId===navHold.id&&Math.hypot(e.clientX-navHold.x,e.clientY-navHold.y)>8)clearNavHold()});
document.addEventListener('pointerup',clearNavHold);document.addEventListener('pointercancel',clearNavHold);
document.addEventListener('contextmenu',e=>{const b=e.target.closest('[data-nav-edit]');if(!b)return;e.preventDefault();clearNavHold();const key=b.dataset.navEdit;if(navSuppress?.key===key&&navSuppress.until>Date.now())return;editNav(key)});
document.addEventListener('keydown',e=>{const b=e.target.closest('[data-nav-edit]');if(b&&(e.key==='ContextMenu'||e.shiftKey&&e.key==='F10')){e.preventDefault();editNav(b.dataset.navEdit)}});
let laneDrafts=[];
function laneMarkup(name,arr,status,v,index){
 if(status==='archive')return '<section class="lane lane-archive" data-lane="" data-history-lane="archive"><div class="lanehead">'+esc(name)+' <span class="n">'+arr.length+'</span></div>'+arr.map(t=>cardMarkup(t,v)).join('')+'</section>';
 const k=v.group,start={tag:v.filter||''};
 if(status!=null)start.status=status;
 else if(k&&k!=='status'&&['tag','due','priority','goal','today',...Object.keys(fields).filter(f=>f.startsWith('custom'))].includes(k)&&arr.length){const value=arr[0][k];if(value!==undefined)start[k]=value}
 laneDrafts[index]={...start,_lane:name};
 const button='<button type="button" class="lane-plus" data-act="lanenew" data-id="'+index+'" title="Добавить в «'+esc(name)+'»" aria-label="Добавить в «'+esc(name)+'»">'+navIcon('plus')+'</button>';
 return '<section class="lane" data-lane="'+(status??'')+'"><div class="lanehead"><i class="dot tone'+status+'"></i>'+esc(name)+' <span class="n">'+arr.length+'</span>'+button+'</div>'+arr.map(t=>cardMarkup(t,v)).join('')+'<button type="button" class="laneadd" data-act="lanenew" data-id="'+index+'" aria-label="Добавить задачу в «'+esc(name)+'»">＋ Добавить задачу</button></section>';
}
function tabOrderDialog(order=[...orderedTabs]){show('Порядок вкладок','Выбери порядок для экрана «Дела».',order.map((k,i)=>'<div class="order-row"><span>'+esc(navMeta(k).name)+'</span><button type="button" class="mini" data-tab-index="'+i+'" data-dir="-1" aria-label="Выше" '+(!i?'disabled':'')+'>↑</button><button type="button" class="mini" data-tab-index="'+i+'" data-dir="1" aria-label="Ниже" '+(i===order.length-1?'disabled':'')+'>↓</button></div>').join(''),'Сохранить',()=>{orderedTabs=order;persist()});
 panel.querySelectorAll('[data-tab-index]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tabIndex,j=i+ +b.dataset.dir;[order[i],order[j]]=[order[j],order[i]];tabOrderDialog(order)})}


const dashOpen=new Set(),dashStepsClosed=new Set(Array.isArray(archive?.dashStepsClosed)?archive.dashStepsClosed:[]);
let completedOpen=archive?.dashFinishedOpen!==false;
const dashboardFields=['status','tag','due','priority','goal','progress','notes'];
const dashFieldKeys=()=>[...dashboardFields,'created','today',...Object.keys(fields).filter(k=>k.startsWith('custom'))];
let dashVisible=(Array.isArray(archive?.dashVisible)?archive.dashVisible:dashboardFields).filter(k=>dashFieldKeys().includes(k));
let dashCompact=(Array.isArray(archive?.dashCompact)?archive.dashCompact:['tag','due','progress']).filter(k=>dashFieldKeys().includes(k));

const dashName=k=>fields[k]?.name||(k==='notes'?'Заметка':k);

const dashStepModes={count:'Счётчик',bar:'Шкала',ring:'Кольцо'};
const dashSampleMode=()=> 'count';
let dashTodayMode=Object.hasOwn(dashStepModes,archive?.dashTodayMode)?archive.dashTodayMode:'count';
function dashIndicator(mode,done,count,expanded=false){
 const pct=count?Math.round(done/count*100):0;
 return '<span class="dash-progress-display" data-progress-mode="'+mode+'" data-progress-percent="'+pct+'" aria-hidden="true">'+
 (mode==='ring'?'<i class="dash-mini-ring" style="--fill:'+pct+'%"></i>':mode==='bar'?'<progress class="dash-step-progress dash-tinybar" tabindex="-1" value="'+done+'" max="'+Math.max(1,count)+'"></progress>':expanded?'':glyph('progress'))+
 '<span>'+(mode==='count'?done+' из '+count:pct+'%')+'</span></span>';
}
function dashChip(k,t){
 const f=fields[k],raw=get(t,k),value=k==='today'?t.planned===todayDate():(f?.type==='boolean'?!!t[k]:raw);
 if(f?.type!=='boolean'&&value===''||k==='today'&&!value)return '';
 const str=k==='notes'?String(value).trim().replace(/\\s+/g,' '):k==='progress'?doneCount(t)+' из '+steps(t).length:f?.type==='date'?fmt(value):f?.type==='boolean'?(value?'Да':'Нет'):value;
 if(!str&&str!==0)return '';
 const val=String(str), body=(k==='status'?'<i class="dot tone'+t.status+'"></i>':glyph(k))+'<span>'+esc(val.length>95?val.slice(0,92)+'…':val)+'</span>';
 const cls='dash-prop-chip dash-prop-'+k+(k==='due'&&t.due<relDate()&&t.status!==3?' dash-prop-late':'');
 if(k==='created')return '<span class="'+cls+'" title="Создано">'+body+'</span>';
 return '<button class="'+cls+'" type="button" data-act="'+(k==='progress'?'dashsteps':'dashprop')+'" data-key="'+k+'" data-id="'+t.id+'" aria-label="'+esc(dashName(k)+': '+val)+'" title="'+esc(dashName(k))+'">'+body+'</button>';
}
function dashChips(keys,t){return keys.filter(k=>dashFieldKeys().includes(k)).map(k=>dashChip(k,t)).join('')}

function dashStepBox(t,{independent=false}={}){
 const count=steps(t).length,done=doneCount(t);
 return '<section class="dash-steps-box '+(independent?'dash-steps-only':'')+'" id="dash-steps-'+t.id+'" aria-label="Шаги задачи"><div class="dash-steps-head"><h3>'+glyph('progress')+' Шаги</h3><span>'+done+' из '+count+'</span></div>'+
 (count?'<progress class="dash-step-progress" aria-label="Выполнено шагов" value="'+done+'" max="'+count+'"></progress>'+stepList(t,'dashboard'):'<p class="dash-dim">Пока нет шагов</p>')+
 '<button type="button" class="dash-step-add" data-act="dashaddstep" data-id="'+t.id+'">＋ Добавить шаг</button></section>';
}
function dashStepsToggle(t,planned,open){
 const count=steps(t).length;if(!count)return '';
 const mode=planned?dashTodayMode:dashSampleMode(t),done=doneCount(t);
 return '<button class="dash-prop-chip dash-prop-progress dash-steps-toggle" type="button" data-act="dashsteps" data-id="'+t.id+'" aria-expanded="'+open+'" aria-controls="dash-steps-'+t.id+'" title="'+(open?'Скрыть шаги':'Показать только шаги')+'" aria-label="'+(open?'Скрыть шаги: ':'Показать шаги: ')+esc(t.title)+' ('+done+' из '+count+')">'+
 '<span class="dash-steps-label">Шаги</span>'+dashIndicator(mode,done,count)+'<span class="dash-steps-chevron" aria-hidden="true"></span></button>';
}
function dashTask(t,kind,reason=''){
 const planned=kind==='plan'||kind==='done',closed=t.status===3,open=dashOpen.has(t.id),label=esc(t.title),onlySteps=!dashStepsClosed.has(t.id)&&steps(t).length>0;
 const shown=open?dashVisible:dashCompact;
 const chips=dashChips(shown.filter(k=>k!=='progress'&&k!=='notes'),t);
 const note=shown.includes('notes')?dashChip('notes',t):'',noteRow=note?'<div class="dash-bottom-note">'+note+'</div>':'';
 const stepToggle=open?'':dashStepsToggle(t,planned,onlySteps);
 return '<article class="dash-card '+(closed?'is-done':'')+'" data-dash-card="'+t.id+'"><div class="dash-task-head">'+
 (planned?'<label class="dash-check"><input type="checkbox" data-dash-done="'+t.id+'" aria-label="Выполнено: '+label+'" '+(closed?'checked':'')+'></label>':'')+
 '<button class="dash-task-title" type="button" aria-expanded="'+open+'" aria-controls="dash-body-'+t.id+'" data-act="dashexpand" data-id="'+t.id+'"><span>'+label+'</span><span class="dash-chevron" aria-hidden="true">'+(open?'⌃':'⌄')+'</span></button>'+
 (open?'<button type="button" class="dash-title-edit" data-act="dashtitle" data-id="'+t.id+'" aria-label="Изменить название дела" title="Изменить название дела">'+navIcon('edit')+'</button>':'')+
 (reason?'<span class="dash-reason '+(reason==='Просрочено'?'':'due-today')+'">'+esc(reason)+'</span>':'')+
 (!planned?'<button class="dash-quick" type="button" data-act="plan" data-id="'+t.id+'" aria-label="На сегодня: '+label+'">＋ На сегодня</button>':'')+'</div>'+
 (open?'<div class="dash-card-body" id="dash-body-'+t.id+'">'+(chips?'<div class="dash-chips">'+chips+'</div>':'')+
 (steps(t).length||dashVisible.includes('progress')?dashStepBox(t):'')+
 '<div class="dash-edit-actions"><button class="tool" type="button" data-act="task" data-id="'+t.id+'">Все поля</button>'+
 '<button class="tool" type="button" data-act="showkanban" data-id="'+t.id+'">Показать канбан</button>'+
 (kind==='plan'?'<button class="tool" type="button" data-act="unplan" data-id="'+t.id+'">Убрать из плана</button>':'')+'</div>'+noteRow+'</div>':
 (chips||stepToggle?'<div class="dash-chips dash-chips-compact '+(planned?'dash-chips-indent':'')+'">'+chips+stepToggle+'</div>':'')+
 '<div hidden id="dash-body-'+t.id+'"></div>'+
 (onlySteps?dashStepBox(t,{independent:true}):stepToggle?'<div hidden id="dash-steps-'+t.id+'"></div>':'')+noteRow)+'</article>';
}
function dashSettings(){
 const keys=dashFieldKeys().filter(k=>k!=='progress');
 const groups=[['compact','Свёрнутая карточка',dashCompact],['expanded','Развёрнутая карточка',dashVisible]];
 const editMode='<fieldset class="dash-field-group dash-mode-group"><legend>Прогресс шагов в «Дела на сегодня»</legend><p class="dash-dim">Один вид для всех свёрнутых карточек, включая выполненные.</p>'+
 Object.entries(dashStepModes).map(([v,n])=>'<label class="dash-mode-option"><input type="radio" name="dash_today_mode" value="'+v+'" '+(v===dashTodayMode?'checked':'')+'><span>'+n+'</span>'+dashIndicator(v,2,3)+'</label>').join('')+'</fieldset>';
 show('Поля карточек дашборда','Изменения сохраняются сразу.',editMode+groups.map(([mode,title,selected])=>'<fieldset class="dash-field-group"><legend>'+title+'</legend>'+keys.map(k=>check(mode+'_'+k,dashName(k),selected.includes(k))).join('')+'</fieldset>').join(''),'Готово',()=>{});
 panel.querySelector('.cancel').hidden=true;
 const form=panel.querySelector('form');
 form.addEventListener('change',()=>{
  const d=new FormData(form);
  dashTodayMode=d.get('dash_today_mode')||'count';
  dashCompact=keys.filter(k=>d.has('compact_'+k));
  dashVisible=['progress',...keys.filter(k=>d.has('expanded_'+k))];
  persist();render(false);
 });
}
function dashEditProp(id,k){
 const t=materialize(id);if(!t||!dashFieldKeys().includes(k)||['progress','created'].includes(k))return;
 const base=clone(t),cur=fieldValue(k,t),f=fields[k];
 const choices=k==='status'?S.map((n,i)=>[i,n]):k==='tag'?[...tagOptions(),['','Без тега']]:k==='priority'?[...['Высокий','Средний','Низкий'].map(n=>[n,n]),['','Без приоритета']]:k==='goal'?[...goals.map(g=>[g.id,g.title]),[0,'Без цели']]:k==='today'||f?.type==='boolean'?[[true,'Да'],[false,'Нет']]:null;
 function commit(v){
  if(!same(v,cur)&&applyEdit(id,{[k]:v},base)===false)return false;
  return true;
 }
 if(choices){
  show(dashName(k),'',choices.map(([v,n],i)=>'<button class="dash-value-choice" type="button" data-value-index="'+i+'" aria-pressed="'+same(v,cur)+'"><span>'+esc(n)+'</span>'+(same(v,cur)?'<span aria-hidden="true">✓</span>':'')+'</button>').join(''),'Готово',()=>{});
  panel.querySelector('.panelactions').hidden=true;
  panel.querySelectorAll('[data-value-index]').forEach(b=>b.onclick=()=>{if(commit(choices[+b.dataset.valueIndex][0])){if(panel.open)panel.close();render(false)}});
  return;
 }
 show(dashName(k),'',fieldInput(k,t),'Сохранить',d=>commit(d.get(k)));
}
function dashEditTitle(id){
 const t=materialize(id);if(!t)return;
 const base=clone(t);
 show('Название дела','',field('Название',inputs('title',t.title,'text','required maxlength="100"')),'Готово',d=>{
  const title=d.get('title').trim();
  if(!title){say('Введи название задачи');return false}
  if(title!==base.title&&applyEdit(id,{title},base)===false)return false;
 });
 panel.querySelector('[name=title]')?.focus({preventScroll:true});
}
function dashAddStep(id){
 const t=byId(id);if(!t)return;
 show('Новый шаг',t.title,field('Название',inputs('step','','text','required maxlength="100"')),'Добавить',d=>{
  const title=d.get('step').trim();if(!title){say('Введи название шага');return false}
  const latest=materialize(id);if(!latest)return;
  dashStepsClosed.delete(id);
  (latest.steps??=[]).push({id:nextId(),title,done:false});propagate(latest);persist();
 });
 panel.querySelector('[name=step]')?.focus({preventScroll:true});
}
function editStep(id,stepId,inDetails=false){
 const t=materialize(id),s=t&&steps(t).find(x=>x.id===stepId);
 if(!s)return;
 const baseTitle=s.title,detailsScroll=panel.querySelector('.panelbody')?.scrollTop||0;
 function backToDetails(){
  render(false);taskDetails(byId(id));
  panel.querySelector('.panelbody').scrollTop=detailsScroll;
  (panel.querySelector('[data-panel-act=editstep][data-step-id="'+stepId+'"]')||
    panel.querySelector('[data-panel-act=addstep]'))?.focus({preventScroll:true});
  return false;
 }
 function editorBack(action, showArrow=false){
  const close=panel.querySelector('.close');
  if(showArrow){close.textContent='‹';close.setAttribute('aria-label','Назад к карточке')}
  close.onclick=action;panel.querySelector('.cancel').onclick=action;
  panel.oncancel=e=>{e.preventDefault();action()};
 }
 function changed(error){
  error.textContent='Шаг уже изменён в другом окне. Вернись к списку шагов и открой его заново.';
  return false;
 }
 function openEditor(value=baseTitle){
  show('Редактировать шаг',t.title,field('Название',inputs('step',value,'text','required maxlength="100"'))+
    '<p class="step-edit-error" role="alert"></p><button type="button" class="tool danger" data-delete-step>Удалить шаг</button>','Готово',d=>{
    const title=d.get('step').trim(),error=panel.querySelector('.step-edit-error');
    if(!title){error.textContent='Введи название шага.';return false}
    const latest=materialize(id),step=latest&&steps(latest).find(x=>x.id===stepId);
    if(!step||step.title!==baseTitle&&step.title!==title)return changed(error);
    if(step.title!==title){step.title=title;persist();say('Название шага обновлено')}
    return inDetails?backToDetails():true;
  });
  const input=panel.querySelector('[name=step]');
  panel.querySelector('[data-delete-step]').onclick=()=>{
   const value=input.value;
   show('Удалить шаг?',baseTitle,'<p class="panelnote">Остальные шаги останутся. Прогресс пересчитается.</p><p class="step-edit-error" role="alert"></p>','Удалить',()=>{
    const latest=materialize(id),step=latest&&steps(latest).find(x=>x.id===stepId);
    if(!step||step.title!==baseTitle)return changed(panel.querySelector('.step-edit-error'));
    latest.steps=steps(latest).filter(x=>x.id!==stepId);
    propagate(latest);persist();say('Шаг удалён');
    return inDetails?backToDetails():true;
   });
   editorBack(()=>openEditor(value));
   panel.querySelector('.cancel').focus({preventScroll:true});
  };
  if(inDetails)editorBack(backToDetails,true);
  input.focus({preventScroll:true});
 }
 openEditor();
}
function dashboardMarkup(){
 const day=todayDate(),calendarDay=relDate(),active=tasks.filter(isActive),inDay=active.filter(t=>t.planned===day);
 const done=tasks.filter(t=>!t.archived&&t.status===3&&(t.completed?t.completed===day:t.planned===day)),planned=inDay.filter(t=>t.status!==3),total=done.length+planned.length,ratio=total?Math.round(done.length/total*100):0;
 const attention=active.filter(t=>t.planned!==day&&((t.due&&t.due<=calendarDay)||(t.planned&&t.planned<day))).sort((a,b)=>(a.due&&a.due<=calendarDay?a.due:'9999').localeCompare(b.due&&b.due<=calendarDay?b.due:'9999'));
 const rows=(arr,kind,empty)=>arr.length?'<div class="dash-card-list">'+arr.map(t=>dashTask(t,kind,kind==='attention'?(t.due&&t.due<calendarDay?'Просрочено':t.due===calendarDay?'Срок сегодня':'Не сделано в прошлый день'):'')).join('')+'</div>':'<p class="dash-dim">'+empty+'</p>';
 return '<div class="dashboard-main">'+
 '<section class="dash-section dash-meter" aria-labelledby="dash-meter-title"><div><h2 id="dash-meter-title">План на день</h2><p aria-live="polite">Выполнено <strong>'+done.length+' из '+total+'</strong></p></div><div class="dash-ring" style="--percent:'+ratio+'%" aria-hidden="true"><span>'+ratio+'%</span></div></section>'+
 '<section class="dash-section dash-today" aria-labelledby="main-plan-heading"><div class="dash-heading"><h2 id="main-plan-heading">Дела на сегодня <span class="pill">'+planned.length+'</span></h2><div class="dash-toolbar"><button class="tool" data-act="dashfields" title="Поля карточек дашборда" aria-label="Поля карточек дашборда">⚙</button><div class="dash-add-anchor"><button class="primary" type="button" data-act="addTodayMenu" title="Добавить дело на сегодня" aria-label="Добавить дело на сегодня" aria-expanded="false" aria-controls="dash-composer">'+navIcon('plus')+'</button></div></div></div>'+
 '<div id="dash-composer" class="dash-quick-form" hidden><form id="dash-quick-form" aria-label="Новое дело на сегодня"><label for="dash-quick-title">Название</label><input id="dash-quick-title" name="title" type="text" required maxlength="100" placeholder="Например, разобрать фото"><details class="dash-quick-options"><summary>Параметры <span>необязательно</span></summary><div id="dash-quick-properties" class="dash-quick-properties"></div></details><div class="dash-quick-actions"><button type="button" class="tool" data-act="cancelNewToday">Отмена</button><button type="submit" class="primary">Добавить на сегодня</button></div></form>'+
 '<div class="dash-inline-picker"><button type="button" class="tool" data-act="todayFromBoard" aria-label="Выбрать из канбана" aria-controls="dash-picker-content" aria-expanded="false">Выбрать из канбана</button><div id="dash-picker-content" hidden aria-label="Выбрать из канбана"></div></div></div>'+
 rows(planned,'plan','Пока нет дел на сегодня.')+
 (done.length?'<details class="dash-finished" id="finished-day" '+(completedOpen?'open':'')+'><summary>Выполнено · '+done.length+'</summary>'+rows(done,'done','')+'</details>':'')+'</section>'+
 '<section class="dash-section dash-attention" aria-labelledby="dash-attention-title"><div class="dash-heading"><div><h2 id="dash-attention-title">Требуют внимания <span class="pill">'+attention.length+'</span></h2><p class="summary">Вне плана: срок сегодня или уже прошёл, либо дело не закрыто в ранее запланированный день.</p></div></div>'+rows(attention,'attention','На сегодня ничего не требует внимания.')+'</section>'+
 '</div>';
}
function closeNewToday(){
 const composer=$('#dash-composer');
 if(!composer||composer.hidden)return;
 composer.hidden=true;$('#dash-quick-form').reset();
 const button=$('[data-act=todayFromBoard]'),picker=$('#dash-picker-content');
 button.setAttribute('aria-expanded','false');picker.hidden=true;picker.replaceChildren();picker.onDashPickerRefresh=null;
 const plus=$('[data-act=addTodayMenu]');
 plus.setAttribute('aria-expanded','false');plus.focus({preventScroll:true});
}
function newToday(){
 const form=$('#dash-quick-form'),input=$('#dash-quick-title'),composer=$('#dash-composer');
 if(!form||!input||!composer)return;
 if(!composer.hidden){closeNewToday();return}
 const options=form.querySelector('details');
 const properties=$('#dash-quick-properties');
 const keys=['tag','due','priority','goal',...Object.keys(fields).filter(k=>k.startsWith('custom')),'notes'];
 const activeStatuses=[0,1,2];
 properties.innerHTML=field('Статус',sel('status',activeStatuses.map(n=>[n,S[n]]),1))+
   keys.map(k=>fieldInput(k,{})).join('');
 options.open=false;
 composer.hidden=false;
 $('[data-act=addTodayMenu]').setAttribute('aria-expanded','true');
 input.focus({preventScroll:true});
 input.scrollIntoView({block:'nearest'});
 form.onsubmit=e=>{
  e.preventDefault();
  const title=input.value.trim();
  if(!title){input.setCustomValidity('Введи название задачи');input.reportValidity();return}
  const d=new FormData(form),requestedStatus=Number(d.get('status'));
  const props=Object.fromEntries(keys.map(k=>[k,k==='goal'?Number(d.get(k)):fields[k]?.type==='boolean'?d.has(k):String(d.get(k)||'').trim()]));
  tasks.push({...props,id:nextId(),title,status:activeStatuses.includes(requestedStatus)?requestedStatus:1,
    planned:todayDate(),today:true,parent:0,created:relDate(),steps:[]});
  closeNewToday();
  persist();render(false);say('Добавлено на сегодня');
  $('[data-act=addTodayMenu]')?.focus({preventScroll:true});
 };
 input.oninput=()=>input.setCustomValidity('');
 form.onreset=()=>{input.setCustomValidity('');options.open=false};
 form.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();closeNewToday()}};
}
function picker(){
 const box=$('#dash-picker-content'),toggle=$('[data-act=todayFromBoard]');
 if(!box||!toggle)return;
 if(!box.hidden){box.hidden=true;toggle.setAttribute('aria-expanded','false');return}
 if(!box.childElementCount){
  let stage=1;const chosen=new Set();
  box.innerHTML='<div class="dash-picker-tabs" role="group" aria-label="Колонки доски">'+[1,2,0,-1].map(n=>'<button type="button" class="chip" data-pick-stage="'+n+'" aria-pressed="'+(stage===n)+'">'+(n===-1?'Все открытые':esc(S[n]))+'</button>').join('')+'</div>'+
   field('Найти в выбранной колонке',inputs('q','','search','placeholder="Название задачи"'))+
   '<div id="pickrows"></div><p class="dash-dim" id="pickselected" aria-live="polite"></p><button class="primary" type="button" id="dash-pick-submit">Добавить выбранные</button>';
  const rows=box.querySelector('#pickrows'),query=box.querySelector('[name=q]'),submit=box.querySelector('#dash-pick-submit');
  const updateCount=()=>{box.querySelector('#pickselected').textContent=chosen.size?'Выбрано: '+chosen.size:'';submit.disabled=!chosen.size};
  const fill=()=>{
   const q=query.value.trim().toLocaleLowerCase('ru'),day=todayDate();
   box.querySelectorAll('[data-pick-stage]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.pickStage===stage)));
   rows.innerHTML=tasks.filter(t=>isActive(t)&&t.planned!==day&&(stage===-1||t.status===stage)&&t.title.toLocaleLowerCase('ru').includes(q)).map(t=>'<label class="pickrow"><input type="checkbox" value="'+t.id+'" '+(chosen.has(t.id)?'checked':'')+'><span>'+esc(t.title)+'<small>'+esc(S[t.status])+'</small></span></label>').join('')||'<p class="panelnote">В этой колонке нет подходящих задач вне плана.</p>';
   updateCount();
  };
  query.oninput=fill;box.querySelectorAll('[data-pick-stage]').forEach(b=>b.onclick=()=>{stage=+b.dataset.pickStage;fill()});
  rows.onchange=e=>{const id=+e.target.value;if(e.target.checked)chosen.add(id);else chosen.delete(id);updateCount()};
  submit.onclick=()=>{
   const day=todayDate();let changed=false;
   for(const id of chosen){const t=materialize(id);if(t&&isActive(t)&&t.planned!==day){t.planned=day;t.today=true;changed=true}}
   if(!changed){chosen.clear();fill();say('Выбранные дела уже в плане или недоступны');return}
   // A half-entered new task is independent of the picker.
   if($('#dash-quick-title').value.trim()){box.replaceChildren();box.hidden=true;box.onDashPickerRefresh=null;toggle.setAttribute('aria-expanded','false')}
   else closeNewToday();
   persist();render(false);say('Задачи добавлены в план');
  };
  box.onDashPickerRefresh=fill;
  fill();
 }else box.onDashPickerRefresh?.();
 box.hidden=false;toggle.setAttribute('aria-expanded','true');
}
function byId(id){return tasks.find(t=>t.id===id)}
function steps(t){return t.steps||[]}
function doneCount(t){return steps(t).filter(s=>s.done).length}
function propagate(t){const before=t.status;if(!steps(t).length||t.archived||t.status===canceledStatus)return;if(doneCount(t)===steps(t).length)t.status=3;else if(t.status===3)t.status=2;updateDone(t,before)}
function statusMove(t,status,other=null){if(!t)return;t=materialize(t.id);
 const commit=()=>{t=materialize(t.id);const before=t.status;if(other)Object.assign(t,other);t.status=status;if(status===canceledStatus){t.planned='';t.today=false;}updateDone(t,before);if(status===3)steps(t).forEach(s=>s.done=true);else if(status!==canceledStatus&&steps(t).length&&doneCount(t)===steps(t).length)steps(t).at(-1).done=false;persist();render();say('Задача перемещена: '+S[status])};
 if(status===3&&steps(t).some(s=>!s.done)){show('Завершить задачу?','Осталось шагов: '+(steps(t).length-doneCount(t))+'. Можно отметить их все и закрыть задачу или отменить перенос.','','Завершить шаги и задачу',commit);return false}
 if(status!==3&&status!==canceledStatus&&t.status===3&&steps(t).length){show('Вернуть задачу?','Чтобы открыть завершённую задачу, сниму галочку с последнего шага. Остальные отметки останутся.','','Вернуть задачу',commit);return false}
 commit();return true
}
function stepList(t,mode='board'){
 const detail=mode==='detail',dashboard=mode==='dashboard';
 const activeSteps=steps(t);
 return '<div class="step-list">'+activeSteps.map((s,i)=>{
  const change=detail?'data-panel-act="editstep" data-task="'+t.id+'" data-step-id="'+s.id+'"':
    'data-act="dashstepedit" data-id="'+t.id+'" data-key="'+s.id+'"';
  const edit=(detail||dashboard)?'<button type="button" class="dash-step-edit" '+change+' aria-label="Редактировать шаг: '+esc(s.title)+'" title="Редактировать шаг">'+navIcon('edit')+'</button>':'';
  const move=detail?'<button type="button" class="mini" data-panel-act="up" data-task="'+t.id+'" data-step-id="'+s.id+'" aria-label="Поднять шаг" '+(i===0?'disabled':'')+'>↑</button><button type="button" class="mini" data-panel-act="down" data-task="'+t.id+'" data-step-id="'+s.id+'" aria-label="Опустить шаг" '+(i===activeSteps.length-1?'disabled':'')+'>↓</button>':'';
  return '<div class="step-row" data-step="'+s.id+'" data-task="'+t.id+'" draggable="true"><label><input type="checkbox" data-task="'+t.id+'" data-toggle-step="'+s.id+'" '+(s.done?'checked':'')+'><span>'+esc(s.title)+'</span></label>'+edit+move+'</div>';
 }).join('')+(activeSteps.length?'':'<p class="panelnote">Пока нет шагов.</p>')+
  (detail?'<button type="button" class="tool" data-panel-act="addstep" data-task="'+t.id+'">＋ Добавить шаг</button>':'')+'</div>';
}


const goalStepsClosed=new Set(Array.isArray(archive?.goalStepsClosed)?archive.goalStepsClosed:[]);

function taskNotePreview(t){
 // Use as the last piece of card content, below its steps.
 const raw=String(t.notes??'').trim();
 return raw?'<span class="kanban-note-preview" data-property="notes">'+glyph('notes')+'<span class="kanban-note-preview-text">'+esc(raw.length>240?raw.slice(0,239)+'…':raw)+'</span></span>':'';
}

const boardStepMode=v=>Object.hasOwn(dashStepModes,v.boardProgress)?v.boardProgress:'count';
const boardStepsOpen=(v,id)=>!v.boardClosedSteps?.includes(id);
function cardMarkup(t,v){
 const buttons=kanbanFieldOrder(v).filter(k=>v.visible.includes(k)).map(k=>pill(t,k)).join(''),planned=t.planned===todayDate(),total=steps(t).length,hasProgress=v.boardShowSteps!==false&&total>0,expanded=hasProgress&&boardStepsOpen(v,t.id);
 const note=v.boardShowNotes!==false?taskNotePreview(t):'';
 const planLabel=planned?'Убрать из плана на сегодня':'В план на сегодня';
 const planIcon=!isActive(t)?'':'<button type="button" class="kanban-plan-icon '+(planned?'is-planned':'')+'" data-act="'+(planned?'unplan':'plan')+'" data-id="'+t.id+'" aria-pressed="'+planned+'" title="'+planLabel+'" aria-label="'+planLabel+'">'+glyph(planned?'today':'due')+'</button>';
 const stepToggle=hasProgress?'<button type="button" class="mini kanban-step-toggle" data-act="expandsteps" data-id="'+t.id+'" aria-expanded="'+expanded+'" aria-controls="kanban-steps-'+t.id+'" aria-label="'+(expanded?'Скрыть шаги: ':'Показать шаги: ')+esc(t.title)+' ('+doneCount(t)+' из '+total+')"><span>Шаги</span>'+dashIndicator(boardStepMode(v),doneCount(t),total,true)+'<span class="kanban-chevron" aria-hidden="true"></span></button>':'';
 return '<article class="card-shell" data-drag-task="'+t.id+'" '+(highlightedTask===t.id?'data-kanban-target="true" ':'')+(!t.archived&&v.group==='status'?'draggable="true"':'')+'><button type="button" class="card" data-act="task" data-id="'+t.id+'" '+(highlightedTask===t.id?'aria-current="true"':'')+'><span class="title">'+esc(t.title)+'</span>'+(buttons?'<span class="props">'+buttons+'</span>':'')+'</button>'+
 ((planIcon||stepToggle)?'<div class="cardbar">'+(stepToggle||'<span></span>')+'<div class="card-actions">'+planIcon+'</div></div>':'')+
 (hasProgress?'<div class="kanban-steps" id="kanban-steps-'+t.id+'" '+(expanded?'':'hidden')+'>'+(expanded?stepList(t):'')+'</div>':'')+
 (note?'<button type="button" class="task-note-preview-button" data-act="task" data-id="'+t.id+'" aria-label="Открыть задачу: '+esc(t.title)+'">'+note+'</button>':'')+'</article>';
}

function goalTaskMarkup(t){
 const count=steps(t).length,expanded=count>0&&!goalStepsClosed.has(t.id),note=taskNotePreview(t);
 const toggle=count?'<button type="button" class="mini kanban-step-toggle" data-act="goalsteps" data-id="'+t.id+'" aria-expanded="'+expanded+'" aria-controls="goal-steps-'+t.id+'" aria-label="'+(expanded?'Скрыть шаги: ':'Показать шаги: ')+esc(t.title)+' ('+doneCount(t)+' из '+count+')"><span>Шаги</span>'+dashIndicator('count',doneCount(t),count,true)+'<span class="kanban-chevron" aria-hidden="true"></span></button>':'';
 return '<article class="goal-task-card" data-goal-task="'+t.id+'"><button type="button" class="goal-task" data-act="task" data-id="'+t.id+'">'+(t.status===3?'✓ ':'○ ')+esc(t.title)+'<span class="props">'+['tag','due','priority'].map(k=>pill(t,k)).join('')+'</span></button>'+
 (toggle?'<div class="goal-step-action">'+toggle+'</div><div class="kanban-steps" id="goal-steps-'+t.id+'" '+(expanded?'':'hidden')+'>'+(expanded?stepList(t):'')+'</div>':'')+
 (note?'<button type="button" class="task-note-preview-button" data-act="task" data-id="'+t.id+'" aria-label="Открыть задачу: '+esc(t.title)+'">'+note+'</button>':'')+'</article>';
}
function goalMarkup(){
 const shown=goals.filter(g=>g.closed===(goalBucket==='closed'));if(!shown.length)return '<p class="empty">'+(goalBucket==='closed'?'Пока нет завершённых целей.':'Нет активных целей.')+'</p>';
 return '<div class="goal-grid">'+shown.map(g=>{const ts=tasks.filter(t=>!t.archived&&t.status!==canceledStatus&&t.goal===g.id);return '<section class="goal-card"><button class="rowopen viewtitle" data-act="opengoal" data-id="'+g.id+'">'+glyph('goal')+' '+esc(g.title)+'</button><p class="summary">'+ts.filter(t=>t.status===3).length+' из '+ts.length+' задач'+(g.closed?' · Завершена':' · Открыта')+'</p>'+ts.map(goalTaskMarkup).join('')+'<button class="laneadd" data-act="goalnewtask" data-id="'+g.id+'">＋ Задача к цели</button></section>'}).join('')+'</div>';
}
function fieldInput(k,t){const f=fields[k];if(k==='goal')return field(fields.goal.name,sel('goal',[[0,'Без цели'],...goals.map(g=>[g.id,g.title])],t.goal||0));
 if(k==='tag')return field(fields.tag.name,sel('tag',[['','Без тега'],...tagOptions()],t.tag));
 if(k==='priority')return field(fields.priority.name,sel('priority',[['','Без приоритета'],...['Высокий','Средний','Низкий'].map(n=>[n,n])],t.priority));
 if(k==='today'||f?.type==='boolean')return check(k,f?.name||'На сегодня',t[k]);
 if(k==='notes')return field('Заметка','<textarea name="notes" rows="3" placeholder="Добавь детали">'+esc(t[k])+'</textarea>');
 return field(f.name,inputs(k,t[k],f.type));
}
function templateForm(draft){const entries=[...baseFieldKeys,...Object.keys(fields).filter(k=>k.startsWith('custom'))];show('Шаблон новой задачи','Название всегда видно. Плюс над доской добавляет в бэклог, плюс в колонке добавляет в эту колонку.',
 entries.map(k=>check('vis_'+k,fields[k]?.name||'Заметка',template.visible.includes(k))).join('')+
 '<fieldset><legend>Значения по умолчанию</legend>'+entries.map(k=>fieldInput(k,template.values)).join('')+'</fieldset>','Сохранить шаблон',d=>{
 template.visible=entries.filter(k=>d.has('vis_'+k));template.values=Object.fromEntries(entries.map(k=>[k,k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'?+d.get(k):d.get(k)]));persist();say('Шаблон сохранён');if(draft){task(draft);return false}});if(draft)panel.querySelectorAll('.close,.cancel').forEach(b=>b.onclick=()=>task(draft));}

const taskValueName=k=>k==='title'?'Название':dashName(k);
function taskValueLabel(k,t){
 const val=get(t,k),f=fields[k];
 if(k==='created'||f?.type==='date')return fmt(t[k])||'Не указано';
 if(k==='today')return t.planned===todayDate()?'Да':'Нет';
 if(f?.type==='boolean')return t[k]?'Да':'Нет';
 return val===''?(k==='notes'?'Добавить заметку':'Не указано'):val;
}
function taskDetails(t){
 if(!t)return;t=materialize(t.id);editorDraft=null;
 const keys=['status',...baseFieldKeys.filter(k=>k!=='today'||isActive(t)),...Object.keys(fields).filter(k=>k.startsWith('custom')),'created'];
 const row=k=>{
  const label=esc(taskValueName(k)),raw=taskValueLabel(k,t),value=esc(raw),icon=k==='status'?'<i class="dot tone'+t.status+'"></i>':glyph(k);
  const body='<span class="task-value-label">'+icon+label+'</span><span class="task-value-text'+(raw==='Не указано'||raw==='Добавить заметку'?' is-empty':'')+'">'+value+'</span>';
  return k==='created'?'<div class="task-value-row task-value-readonly" data-task-field="'+k+'">'+body+'</div>':
  '<button class="task-value-row" type="button" data-panel-act="taskvalue" data-task="'+t.id+'" data-task-field="'+k+'">'+body+'<span aria-hidden="true" class="task-value-arrow">›</span></button>';
 };
 const calendarSource=t.calendarEventId?'<p class="panelnote">Из Google Календаря'+(t.calendarTime?' · '+esc(t.calendarTime):'')+
  (calendarLink(t.calendarUrl)?' · <a href="'+esc(t.calendarUrl)+'" target="_blank" rel="noopener noreferrer">Открыть событие ↗</a>':'')+'</p>':'';
 const notionSource=/^[a-f0-9]{32}$/i.test(t.notionId||'')?'<p class="panelnote"><a href="https://app.notion.com/p/'+t.notionId+'" target="_blank" rel="noopener noreferrer">Открыть исходник в Notion ↗</a>'+
  (t.sourceUrgency?' · Срочность: '+esc(t.sourceUrgency):'')+(t.sourceDeadline&&t.sourceDeadline.length>10?' · Исходный срок: '+esc(t.sourceDeadline):'')+'</p>':'';
 show(t.title,'',calendarSource+notionSource+'<button type="button" class="task-rename" data-panel-act="taskvalue" data-task="'+t.id+'" data-task-field="title">'+glyph('notes')+' Изменить название</button><div class="task-value-list">'+keys.filter(k=>k!=='notes').map(row).join('')+'</div><fieldset class="task-detail-steps"><legend>Шаги · '+doneCount(t)+' из '+steps(t).length+'</legend>'+stepList(t,'detail')+'</fieldset><div class="task-note-value">'+row('notes')+'</div><button type="button" class="tool history-card-action" data-panel-act="'+(t.archived?'restorehistory':'archivehistory')+'" data-task="'+t.id+'">'+(t.archived?'Вернуть из архива':'В архив')+'</button>','Готово',()=>{});
 panel.querySelector('form').classList.add('task-detail');
 panel.querySelector('.panelactions').hidden=true;
}
function taskValueChoices(k){
 return k==='status'?S.map((n,i)=>[i,n]):k==='tag'?[...tagOptions(),['','Без тега']]:k==='priority'?[...['Высокий','Средний','Низкий'].map(n=>[n,n]),['','Без приоритета']]:k==='goal'?[...goals.map(g=>[g.id,g.title]),[0,'Без цели']]:k==='today'||fields[k]?.type==='boolean'?[[true,'Да'],[false,'Нет']]:null;
}
function taskValueEditor(id,k){
 const t=materialize(id);if(!t||!['title','status',...baseFieldKeys,...Object.keys(fields).filter(k=>k.startsWith('custom'))].includes(k))return;
 let base=clone(t),cur=fieldValue(k,t);const options=taskValueChoices(k);
 const back=()=>taskDetails(byId(id));
 function set(v){
  if(same(v,cur))return true;
  if(applyEdit(id,{[k]:v},base)===false)return false;
  base=clone(materialize(id));cur=fieldValue(k,base);render(false);return true;
 }
 function controls(){
  panel.querySelector('.close').onclick=back;
  panel.querySelector('.close').textContent='‹';
  panel.querySelector('.close').setAttribute('aria-label','Назад к карточке');
  panel.querySelector('form').onsubmit=e=>{e.preventDefault();back()};
 }
 if(options){
  show(taskValueName(k),'',options.map(([v,n],i)=>'<button class="task-option" type="button" data-task-choice="'+i+'" aria-pressed="'+same(v,cur)+'"><span>'+esc(n)+'</span>'+(same(v,cur)?'<span aria-hidden="true">✓</span>':'')+'</button>').join(''),'Готово',()=>{});
  panel.querySelector('.panelactions').hidden=true;controls();
  panel.querySelectorAll('[data-task-choice]').forEach(btn=>btn.onclick=()=>{if(set(options[+btn.dataset.taskChoice][0]))back()});
  return;
 }
 const input=k==='title'?field('Название',inputs('title',t.title,'text','required maxlength="100"')):fieldInput(k,t);
 show(taskValueName(k),'Изменения сохраняются по мере ввода.',input,'Готово',()=>{});
 panel.querySelector('.cancel').hidden=true;controls();
 const el=panel.querySelector('[name="'+k+'"]');el.focus();if(k==='notes')growNote(el);
 const save=()=>{
  const v=k==='title'?el.value.trim():el.value;
  if(k==='title'&&!v||!el.validity.valid)return;
  set(v);
 };
 el.addEventListener('input',save);el.addEventListener('change',save);
}
let newTaskDraft={};
function task(t){if(!t)return;if(t.id){taskDetails(t);return}newTaskDraft={...t};
 const keys=[...baseFieldKeys,...Object.keys(fields).filter(k=>k.startsWith('custom'))],val={...template.values,...t};
 const fromGoal=!!t.goal,fromLane=!!t._lane,shown=keys.filter(k=>template.visible.includes(k));
 editorDraft=null;
 show('Новая задача',fromLane?'Колонка: «'+t._lane+'».':fromGoal?'Выбери статус или оставь задачу в бэклоге.':'Введите название и сохраните. Статус: «Бэклог».',
 field('Название',inputs('title',val.title,'text','required maxlength="100"'))+
 (fromGoal?field(fields.status.name,sel('status',S.map((n,i)=>[i,n]),val.status??0)):'')+
 '<button type="button" class="tool" data-panel-act="template" data-goal="'+(t.goal||0)+'">Редактировать шаблон</button>'+
 shown.map(k=>fieldInput(k,val)).join(''),
 (fromGoal||fromLane)?'Создать задачу':'Создать в бэклоге',d=>{
  let title=d.get('title').trim();if(!title){say('Введи название задачи');return false}
  const out={...template.values,...t,title};for(const k of shown)out[k]=k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'?+d.get(k):d.get(k);
  const status=fromGoal?+d.get('status'):(t.status??0);delete out._lane;
  tasks.push({...out,id:nextId(),status,planned:out.today&&status!==3&&status!==canceledStatus?todayDate():'',completed:status===3?todayDate():'',created:relDate(),steps:[]});persist();say(status===0?'Задача добавлена в бэклог':'Задача добавлена: '+S[status]);
 });}


function kanbanFieldOrder(v){
 const keys=Object.keys(fields).filter(k=>k!=='progress'&&k!=='notes');
 return [...new Set([...(v.boardFieldOrder||v.visible||[]),...keys])].filter(k=>keys.includes(k));
}
function moveKanbanField(key,to){
 const v=vs(),order=kanbanFieldOrder(v),from=order.indexOf(key);
 if(v.layout!=='board'||from===-1||to===from||to<0||to>=order.length)return;
 order.splice(from,1);order.splice(to,0,key);v.boardFieldOrder=order;
 const y=panel.scrollTop;persist();render(false);fieldPanel();panel.scrollTop=y;
 panel.querySelector('[data-board-grip="'+key+'"]')?.focus({preventScroll:true});
}
let boardFieldDrag=null;
function boardFieldDragTarget(y){
 const g=boardFieldDrag;if(!g||!g.active)return;
 const list=panel.querySelector('.board-fields-list');if(!list)return;
 const dlg=panel.getBoundingClientRect();
 if(y<dlg.top+38)panel.scrollTop-=8;
 if(y>dlg.bottom-38)panel.scrollTop+=8;
 const rows=Array.from(list.querySelectorAll('[data-board-row]')).filter(r=>r!==g.row);
 const edge=rows.find(r=>{const box=r.getBoundingClientRect();return y<box.top+box.height/2});
 rows.forEach(r=>r.classList.toggle('board-drop-before',r===edge));
 list.classList.toggle('board-drop-end',!edge);
 g.to=edge?rows.indexOf(edge):rows.length;
}
function stopBoardFieldDrag(){
 const g=boardFieldDrag;if(!g)return;
 boardFieldDrag=null;
 g.row.classList.remove('board-field-source');
 panel.querySelectorAll('.board-drop-before,.board-drop-end').forEach(x=>x.classList.remove('board-drop-before','board-drop-end'));
}
panel.addEventListener('pointerdown',e=>{
 const handle=e.target.closest('[data-board-grip]');if(!handle||e.button!==0)return;
 const row=handle.closest('[data-board-row]');
 boardFieldDrag={key:handle.dataset.boardGrip,pointer:e.pointerId,row,startY:e.clientY,active:false,to:-1};
 handle.setPointerCapture(e.pointerId);
});
panel.addEventListener('pointermove',e=>{
 const g=boardFieldDrag;if(!g||g.pointer!==e.pointerId)return;
 if(!g.active&&Math.abs(e.clientY-g.startY)<5)return;
 g.active=true;g.row.classList.add('board-field-source');boardFieldDragTarget(e.clientY);
});
panel.addEventListener('pointerup',e=>{
 const g=boardFieldDrag;if(!g||g.pointer!==e.pointerId)return;
 if(g.active)boardFieldDragTarget(e.clientY);
 stopBoardFieldDrag();
 if(g.active){e.preventDefault();moveKanbanField(g.key,g.to)}
});
panel.addEventListener('pointercancel',stopBoardFieldDrag);
panel.addEventListener('keydown',e=>{
 const handle=e.target.closest('[data-board-grip]');if(!handle||!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();const key=handle.dataset.boardGrip,from=kanbanFieldOrder(vs()).indexOf(key);
 moveKanbanField(key,from+(e.key==='ArrowUp'?-1:1));
});

function fieldPanel(){
 const v=vs(),board=v.layout==='board';
 const progressSettings=board?'<fieldset class="dash-field-group kanban-step-settings"><legend>Шаги на карточках</legend>'+
 check('boardShowSteps','Показывать шаги и прогресс',v.boardShowSteps!==false)+
 '<div class="kanban-step-options" '+(v.boardShowSteps===false?'hidden':'')+'><p class="panelnote">Вид прогресса для всей этой доски</p>'+
 Object.entries(dashStepModes).map(([k,n])=>'<label class="dash-mode-option"><input type="radio" name="boardProgress" value="'+k+'" '+(boardStepMode(v)===k?'checked':'')+'><span>'+n+'</span>'+dashIndicator(k,2,3,true)+'</label>').join('')+'</div></fieldset>':'';
 const rows=(board?kanbanFieldOrder(v).map(k=>[k,fields[k].name]):fopts()).map(([k,n])=>'<div class="property-row" data-field-key="'+k+'" '+(board?'data-board-row="'+k+'"':'')+'>'+
 (board?'<button type="button" class="board-field-grip" title="Перетащить поле" aria-label="Переместить поле: '+esc(n)+'" data-board-grip="'+k+'"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><circle cx="6" cy="3" r="1"/><circle cx="10" cy="3" r="1"/><circle cx="6" cy="8" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="6" cy="13" r="1"/><circle cx="10" cy="13" r="1"/></svg></button>':'')+
 (k==='status'?'<i class="dot"></i>':glyph(k))+check(k,n,v.visible.includes(k))+'<button type="button" class="mini" data-panel-act="editfield" data-field="'+k+'" aria-label="Настроить поле: '+esc(n)+'">⋯</button></div>').join('');
 if(board)v.boardFieldOrder=kanbanFieldOrder(v);
 show(board?'Поля карточек канбана':'Поля текущего вида',board?'Перетаскивай поля за точки слева. Порядок и галочки применяются сразу к этой доске. Заметка остаётся под шагами.':'Галочка сразу скрывает или показывает поле только в этом виде. Правый клик или ⋯ открывает настройки самого поля.',
 progressSettings+(board?'<div class="board-fields-list">'+rows+'</div><div class="property-row board-note-setting">'+glyph('notes')+check('boardShowNotes','Заметка',v.boardShowNotes!==false)+'<span class="board-note-pinned">Под шагами</span></div>':rows)+
 '<button type="button" class="tool field-add" data-panel-act="addfield">＋ Добавить поле</button>','Готово',()=>{});
 panel.querySelector('.cancel').hidden=true;
}
function editField(k){const f=fields[k],custom=k?.startsWith('custom'),fresh=!f;show(fresh?'Новое поле':'Настройки поля',
 fresh?'Новое поле можно заполнить в задаче и показать в любом представлении.':custom?'Название меняется во всех видах. Сменить тип можно, пока поле пустое.':'Системное поле можно переименовать и скрыть, но нельзя удалить.',
 field('Название',inputs('name',f?.name,'text','required maxlength="30"'))+
 (fresh||custom?field('Тип',sel('type',Object.entries(fieldTypes),f?.type||'text')):'')+
 (k!=='status'?field('Иконка',sel('icon',[['','По типу поля'],...Object.entries(icons).map(([id,[label]])=>[id,label])],f?.icon||'')):'')+
 (custom?'<button class="tool danger" type="button" data-panel-act="deletefield" data-field="'+k+'">Удалить поле</button>':''),
 'Сохранить',d=>{
 const n=d.get('name').trim();if(!n){say('Введи название поля');return false}
 if(Object.entries(fields).some(([id,item])=>id!==k&&item.name.toLowerCase()===n.toLowerCase())){say('Поле с таким названием уже есть');return false}
 const type=d.get('type')||f.type;
 if(custom&&type!==f.type&&[...tasks,template.values].some(t=>t[k]!==undefined&&t[k]!==null&&t[k]!==''&&t[k]!==false)){say('Сначала очисти значения поля');return false}
 if(fresh){
  // A field key is part of every card and view storing it. Never reuse an existing key.
  let id;do{id='custom'+nextId()}while(Object.hasOwn(fields,id));
  fields[id]={name:n,type,icon:d.get('icon')||''};vs().visible.push(id);
 }else fields[k]={name:n,type,icon:d.get('icon')||''};
 persist();render();fieldPanel();return false;
 });}
function deleteField(k){if(!k?.startsWith('custom')||!fields[k])return;show('Удалить «'+fields[k].name+'»?','Поле и его значения исчезнут из всех карточек и видов макета.','','Удалить',()=>{
 delete fields[k];tasks.forEach(t=>delete t[k]);views.forEach(v=>{v.visible=v.visible.filter(x=>x!==k);if(v.sort===k)v.sort='';if(v.group===k)v.group=''});template.visible=template.visible.filter(x=>x!==k);delete template.values[k];persist();render();fieldPanel();return false;
 });}
function editGoal(g){show(g?'Цель':'Новая цель','Цель закрывается вручную, независимо от прогресса задач.',
 field('Название',inputs('name',g?.title,'text','required maxlength="80"'))+check('closed','Цель завершена',g?.closed),
 'Сохранить',d=>{const title=d.get('name').trim();if(!title){say('Введи название цели');return false}if(g){const was=g.closed;Object.assign(g,{title,closed:d.has('closed')});if(was!==g.closed)say(g.closed?'Цель перемещена в «Завершённые»':'Цель вернулась в «Активные»')}else goals.push({id:nextId(),title,closed:d.has('closed')});persist()});}
function reorderStep(t,from,to){const draft=collectDraft(),a=steps(t);if(from<0||to<0||from===to||to>=a.length)return;const [s]=a.splice(from,1);a.splice(to,0,s);persist();if(panel.open)restoreDraft(t,draft);else render()}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-panel-act]');if(!b)return;const t=b.dataset.task?materialize(+b.dataset.task):null,id=b.dataset.field,k=b.dataset.panelAct;
 if(k==='template'){
 const form=panel.querySelector('form'),d=new FormData(form),draft={...newTaskDraft,title:d.get('title')};
 for(const k of [...baseFieldKeys,...Object.keys(fields).filter(key=>key.startsWith('custom'))])if(form.elements.namedItem(k))draft[k]=k==='today'||fields[k]?.type==='boolean'?d.has(k):k==='goal'?+d.get(k):d.get(k);
 if(form.elements.namedItem('status'))draft.status=+d.get('status');
 templateForm(draft);return;
 }
 if(k==='editfield'){editField(id);return}
 if(k==='addfield'){editField();return}
 if(k==='deletefield'){deleteField(id);return}
 if(!t)return;
 if(k==='archivehistory'||k==='restorehistory'){
   if(k==='archivehistory')show('Убрать в архив?',t.title,'<p class="panelnote">Статус и шаги останутся. Вернуть задачу можно из меню вида.</p>','В архив',()=>{
    const fresh=materialize(t.id);fresh.archived=true;fresh.planned='';fresh.today=false;persist();say('Задача в архиве');
   });
   else restoreHistory(t.id);
   return
 }
 if(k==='taskvalue'){taskValueEditor(t.id,b.dataset.taskField);return}
 if(k==='editstep'){editStep(t.id,+b.dataset.stepId,true);return}
 if(k==='up'||k==='down'){const i=steps(t).findIndex(s=>s.id===+b.dataset.stepId);reorderStep(t,i,i+(k==='up'?-1:1));return}
 if(k==='addstep'){const draft=collectDraft();show('Новый шаг','Шаг появится внутри задачи «'+t.title+'».',field('Название',inputs('s','','text','required maxlength="100"')),'Добавить',d=>{
 const title=d.get('s').trim();if(!title){say('Введи название шага');return false}
 (t.steps??=[]).push({id:nextId(),title,done:false});propagate(t);persist();render();restoreDraft(t,draft);return false;
 });panel.querySelectorAll('.cancel,.close').forEach(b=>b.onclick=()=>restoreDraft(t,draft));}});
panel.addEventListener('contextmenu',e=>{const row=e.target.closest('[data-field-key]');if(!row)return;e.preventDefault();editField(row.dataset.fieldKey)});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset?.dashDone){const t=materialize(+el.dataset.dashDone);if(!t)return;el.checked=t.status===3;if(t.status===3)statusMove(t,t.dashPrevStatus??2);else statusMove(t,3,{dashPrevStatus:t.status});return}
 if(el.dataset?.toggleStep){const draft=collectDraft(),t=materialize(+el.dataset.task);const s=steps(t).find(s=>s.id===+el.dataset.toggleStep);if(!s)return;const before=t.status;s.done=el.checked;propagate(t);persist();render();if(panel.open)restoreDraft(t,draft);if(before!==t.status)say(t.status===3?'Все шаги выполнены. Задача в «Сделано».':'Задача возвращена в «В процессе».');return}
 if(panel.open&&el.name==='boardShowNotes'&&el.closest('.board-note-setting')){
  vs().boardShowNotes=el.checked;persist();render(false);return
 }
 if(panel.open&&el.name==='boardShowSteps'&&el.closest('.kanban-step-settings')){
  vs().boardShowSteps=el.checked;panel.querySelector('.kanban-step-options').hidden=!el.checked;persist();render(false);return
 }
 if(panel.open&&el.name==='boardProgress'&&el.closest('.kanban-step-settings')&&el.checked&&Object.hasOwn(dashStepModes,el.value)){
  vs().boardProgress=el.value;persist();render(false);return
 }
 if(panel.open&&el.closest('.property-row')){const k=el.name,v=vs();if(el.checked&&!v.visible.includes(k))v.visible.push(k);if(!el.checked)v.visible=v.visible.filter(x=>x!==k);persist();render();}});

let touchMove=null;
function touchLane(x,y){
 const lane=document.elementFromPoint(x,y)?.closest('.board [data-lane]');
 return lane&&lane.dataset.lane!==''?lane:null;
}
function touchGhost(g){
 if(touchMove!==g||!g.active)return;
 const rect=g.board.getBoundingClientRect();
 const inside=g.y>=rect.top-16&&g.y<=rect.bottom+16;
 const margin=Math.min(48,rect.width*.12);
 if(inside&&g.x>rect.left-20&&g.x<rect.right+20){
  if(g.x>rect.right-margin)g.board.scrollLeft+=Math.min(16,(g.x-rect.right+margin)*.38);
  if(g.x<rect.left+margin)g.board.scrollLeft-=Math.min(16,(rect.left+margin-g.x)*.38);
 }
 const lane=touchLane(g.x,g.y);
 if(lane!==g.lane){g.lane?.classList.remove('drag-target');lane?.classList.add('drag-target');g.lane=lane}
 g.ghost.style.transform='translate3d('+Math.max(3,Math.min(innerWidth-g.width-3,g.x-g.offset))+'px,'+(g.y+13)+'px,0)';
 g.animation=requestAnimationFrame(()=>touchGhost(g));
}
function touchCleanup(g){
 clearTimeout(g.timer);cancelAnimationFrame(g.animation);
 g.ghost?.remove();g.card.classList.remove('touch-source');g.board.classList.remove('touch-moving');g.lane?.classList.remove('drag-target');touchMove=null;
}
const boardSurface=$('#content');
boardSurface.addEventListener('touchstart',e=>{
 if(e.touches.length!==1){if(touchMove)touchCleanup(touchMove);return}
 const hit=e.target.closest('.board .card[data-act=task]'),card=hit?.closest('.card-shell[draggable=true]');
 if(!card||panel.open)return;
 const p=e.touches[0],r=card.getBoundingClientRect(),board=card.closest('.board');
 const g={id:+card.dataset.dragTask,tid:p.identifier,x:p.clientX,y:p.clientY,startX:p.clientX,startY:p.clientY,offset:p.clientX-r.left,width:Math.min(r.width,innerWidth-12),card,board,active:false};
 touchMove=g;g.timer=setTimeout(()=>{
  if(touchMove!==g)return;
  g.active=true;g.card.classList.add('touch-source');g.board.classList.add('touch-moving');
  const ghost=document.createElement('div');ghost.setAttribute('aria-hidden','true');ghost.className='touch-ghost';ghost.style.width=g.width+'px';ghost.textContent=byId(g.id)?.title||'';document.body.append(ghost);g.ghost=ghost;touchGhost(g);
 },270);
},{passive:true});
document.addEventListener('touchmove',e=>{
 const g=touchMove;if(!g)return;
 const p=Array.from(e.changedTouches).find(t=>t.identifier===g.tid);if(!p)return;
 if(!g.active&&Math.hypot(p.clientX-g.startX,p.clientY-g.startY)>9){touchCleanup(g);return}
 g.x=p.clientX;g.y=p.clientY;
 if(g.active&&e.cancelable)e.preventDefault();
},{passive:false});
document.addEventListener('touchend',e=>{
 const g=touchMove;if(!g)return;
 const p=Array.from(e.changedTouches).find(t=>t.identifier===g.tid);if(!p)return;
 if(!g.active){touchCleanup(g);return}
 if(e.cancelable)e.preventDefault();
 const lane=touchLane(p.clientX,p.clientY),t=byId(g.id);
 touchCleanup(g);
 if(t&&lane&&t.status!==+lane.dataset.lane)statusMove(t,+lane.dataset.lane);
},{passive:false});
document.addEventListener('touchcancel',()=>{if(touchMove)touchCleanup(touchMove)});
boardSurface.addEventListener('contextmenu',e=>{if(touchMove)e.preventDefault()});

document.addEventListener('dragstart',e=>{if(touchMove){e.preventDefault();return}const s=e.target.closest('[data-step]');const c=e.target.closest('[data-drag-task]');if(s){movingStep={task:+s.dataset.task,id:+s.dataset.step};moving=null;}else if(c){moving=+c.dataset.dragTask;movingStep=null;}else return;e.dataTransfer.setData('text/plain',String(moving??movingStep.id));e.dataTransfer.effectAllowed='move'});
document.addEventListener('dragover',e=>{const s=e.target.closest('[data-step]'),l=e.target.closest('[data-lane]');if(movingStep&&s&&+s.dataset.task===movingStep.task||moving&&l&&l.dataset.lane!==''){e.preventDefault();e.dataTransfer.dropEffect='move'}});
document.addEventListener('drop',e=>{const s=e.target.closest('[data-step]'),l=e.target.closest('[data-lane]');if(movingStep&&s&&+s.dataset.task===movingStep.task){e.preventDefault();const t=byId(movingStep.task);reorderStep(t,steps(t).findIndex(x=>x.id===movingStep.id),steps(t).findIndex(x=>x.id===+s.dataset.step));}else if(moving&&l&&l.dataset.lane!==''){e.preventDefault();const t=byId(moving);if(t.status!==+l.dataset.lane)statusMove(t,+l.dataset.lane)}moving=null;movingStep=null});
document.addEventListener('dragend',()=>{moving=null;movingStep=null});
function restoreHistory(id,returnToArchive=false){
 const t=materialize(id);if(!t?.archived)return;
 const commit=status=>{
  const fresh=materialize(id);if(!fresh?.archived)return;
  fresh.archived=false;fresh.archiveNeedsStatus=false;fresh.status=status;fresh.planned='';fresh.today=false;persist();render(false);say('Задача возвращена в «'+S[status]+'»');
 };
 if(t.archiveNeedsStatus??t.sourceStage==='Архив'){
  show('Вернуть из архива',t.title,field('В какой столбец',sel('status',S.map((name,i)=>[i,name]),t.status)),'Вернуть',d=>commit(+d.get('status')));
 }else{commit(t.status);if(returnToArchive)historyDialog();else taskDetails(t)}
}
function historyDialog(){
 const items=tasks.filter(t=>t.archived);
 show('Архив задач','Карточки скрыты на доске и в плане дня. Здесь можно открыть или вернуть любую из них.',
  items.length?items.map(t=>'<div class="history-row"><button type="button" class="rowopen" data-history-open="'+t.id+'">'+esc(t.title)+'</button><button type="button" class="tool" data-history-restore="'+t.id+'">Вернуть</button></div>').join(''):'<p class="panelnote">Архив пока пуст.</p>','Закрыть',()=>{});
 panel.querySelector('.cancel').hidden=true;
 panel.querySelectorAll('[data-history-open]').forEach(b=>b.onclick=()=>taskDetails(byId(+b.dataset.historyOpen)));
 panel.querySelectorAll('[data-history-restore]').forEach(b=>b.onclick=()=>restoreHistory(+b.dataset.historyRestore,true));
}
function act(k,id,key){const v=vs(); if(k==='view'){highlightedTask=null;linkBoard=null;goalsMode=false;view=id;render();return}
 if(k==='goals'){highlightedTask=null;linkBoard=null;goalsMode=true;render();return}
 if(k==='columneye'){setColumnOptions($('#column-options').hidden);return}
 if(k==='showkanban'&&screen==='dashboard'&&byId(id)){
  bridge.postMessage({type:'deeds:open-kanban',id});return
 }
 if(k==='viewmore'){setColumnOptions(false);setViewOptions($('#view-options').hidden);return}
 if(['taborder','addview','filter','sort','group','fields','history'].includes(k))setViewOptions(false,true);
 if(k==='taborder'){tabOrderDialog();return}
 if(k==='goalactive'||k==='goalclosed'){goalBucket=k==='goalclosed'?'closed':'active';render();return}
 if(k==='addTodayMenu'){newToday();return}
 if(k==='cancelNewToday'){closeNewToday();return}
 if(k==='picker'||k==='todayFromBoard'){picker();return}
 if(k==='dashfields'){dashSettings();return}
 if(k==='dashprop'){dashEditProp(id,key);return}
 if(k==='dashsteps'){if(dashStepsClosed.has(id))dashStepsClosed.delete(id);else dashStepsClosed.add(id);persist();render(false);document.querySelector('[data-dash-card="'+id+'"] .dash-steps-toggle')?.focus({preventScroll:true});return}
 if(k==='dashaddstep'){dashAddStep(id);return}
 if(k==='dashtitle'){dashEditTitle(id);return}
 if(k==='dashstepedit'){editStep(id,Number(key));return}
 if(k==='dashexpand'){if(dashOpen.has(id))dashOpen.delete(id);else dashOpen.add(id);render(false);document.querySelector('[data-act=dashexpand][data-id="'+id+'"]')?.focus({preventScroll:true});return}
 if(['plan','unplan','starttoday','donetoday'].includes(k)){const t=materialize(id);if(!t)return;if(k==='plan'||k==='unplan'){setPlan(t,k==='plan');return}if(isActive(t))statusMove(t,k==='starttoday'?2:3);return}

 if(k==='addgoal'){editGoal();return}
 if(k==='opengoal'){editGoal(goals.find(g=>g.id===id));return}
 if(k==='goalnewtask'){task({goal:id});return}
 if(k==='goalsteps'){
  if(goalStepsClosed.has(id))goalStepsClosed.delete(id);else goalStepsClosed.add(id);
  persist();render(false);document.querySelector('[data-act=goalsteps][data-id="'+id+'"]')?.focus({preventScroll:true});return
 }
 if(k==='expandsteps'){
  const closed=new Set(v.boardClosedSteps||[]);
  if(closed.has(id))closed.delete(id);else closed.add(id);
  v.boardClosedSteps=[...closed];persist();render(false);
  document.querySelector('.kanban-step-toggle[data-id="'+id+'"]')?.focus({preventScroll:true});return
 }
 if(k==='task'){task(tasks.find(t=>t.id===id));return}
 if(k==='new'){task({});return}
 if(k==='lanenew'){const t=laneDrafts[id];if(t)task(t);return}
 if(k==='filter')show('Фильтр','Настройка только для вида «'+v.name+'».',field('Тег',sel('filter',[['','Все теги'],...tagOptions()],v.filter)),'Применить',d=>{v.filter=d.get('filter')});
 if(k==='sort')show('Сортировка','Настройка только для вида «'+v.name+'».',field('Сортировать по',sel('sort',[['','Без сортировки'],['title','Название'],...fopts()],v.sort))+check('desc','В обратном порядке',v.desc),'Применить',d=>{v.sort=d.get('sort');v.desc=d.has('desc')});
 if(k==='group')show('Группы','На доске это колонки, в таблице — заголовки групп.',field('Группировать по',sel('group',[['','Без групп'],...fopts()],v.group)),'Применить',d=>{v.group=d.get('group')});
 if(k==='fields'){fieldPanel();return}
 if(k==='history'){historyDialog();return}
 if(k==='addview')show('Новое представление','Данные те же, настройки сохраняются отдельно.',field('Название',inputs('name','','text','required maxlength="24"'))+field('Вид',sel('layout',[['board','Канбан'],['table','Таблица']],'board')),'Создать',d=>{const name=d.get('name').trim();if(!name){say('Введи название вида');return false}const layout=d.get('layout');views.push({name,layout,group:layout==='board'?'status':'',visible:layout==='board'?['tag','due']:['status','tag','due']});view=views.length-1});
}
$('#device').onclick=e=>{phone=!phone;$('#stage').classList.toggle('phone',phone);e.currentTarget.setAttribute('aria-pressed',phone);e.currentTarget.textContent=phone?'▣ Вид с Mac':'▯ Вид с телефона'};
$('main').onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;if(b.dataset.navEdit&&navSuppress?.key===b.dataset.navEdit&&navSuppress.until>Date.now()){navSuppress=null;return}act(b.dataset.act,Number(b.dataset.id),b.dataset.key)};
$('#nav-deeds').onclick=()=>{screen='deeds';render()};$('#nav-dash').onclick=()=>{screen='dashboard';render()};
function revealKanbanTask(){
 const card=$('[data-kanban-target=true]'),board=$('#kanban-board');
 if(!card||!board)return;
 revealedTask=true;
 requestAnimationFrame(()=>{
  const rect=card.getBoundingClientRect(),bounds=board.getBoundingClientRect();
  board.scrollLeft+=rect.left-bounds.left-(bounds.width-rect.width)/2;
  card.querySelector('.card').focus({preventScroll:true});
  bridge.postMessage({type:'deeds:locate',offset:rect.top,height:rect.height});
 });
}
deedsNotify=say;
if(highlightedTask){
 const target=byId(highlightedTask);
 let boardIndex=views.findIndex(v=>v.layout==='board'&&v.group==='status'&&!v.today&&!v.filter);
 if(boardIndex<0)boardIndex=views.findIndex(v=>v.layout==='board'&&(!v.filter||v.filter===target?.tag));
 if(boardIndex<0)boardIndex=views.findIndex(v=>v.layout==='board');
 // A badly edited older setup can have no saved board view; do not mutate it to handle a link.
 if(boardIndex<0)linkBoard={name:'Канбан',layout:'board',group:'status',visible:['status','tag','due']};
 else view=boardIndex;
 if(!target){highlightedTask=null;say('Задача не найдена на доске.')}
}
render(false);
let seenDay=relDate(),seenPlan=todayDate();
function refreshDates(){
 const day=relDate(),plan=todayDate();
 if(seenDay===day&&seenPlan===plan)return;
 seenDay=day;seenPlan=plan;render(false);
}
// Focus/visibility aren't guaranteed for a nested iframe while the app resumes.
window.addEventListener('focus',refreshDates);
window.addEventListener('pageshow',refreshDates);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDates()});
function refreshAtMinute(){setTimeout(()=>{refreshDates();refreshAtMinute()},60_000-Date.now()%60_000+5)}
refreshAtMinute();
const stage=document.querySelector('.stage');
const reportHeight=()=>bridge.postMessage({type:'deeds:height',height:Math.ceil(stage.getBoundingClientRect().height)});
new ResizeObserver(reportHeight).observe(stage);reportHeight();
new MutationObserver(()=>bridge.postMessage({type:'deeds:overlay',open:panel.open}))
 .observe(panel,{attributes:true,attributeFilter:['open']});
}
<\/script></html>
`,title:c===`deeds`?`Дела`:`Сделать сегодня · пилот`,onLoad:K}),N&&(0,h.jsx)(`dialog`,{ref:F,onCancel:e=>{e.preventDefault(),k||(A(!0),N.resolve(new Set))},style:{maxWidth:`min(94vw,560px)`,maxHeight:`85dvh`,overflow:`auto`},children:(0,h.jsxs)(`form`,{onSubmit:e=>{if(e.preventDefault(),k)return;let t=new FormData(e.currentTarget);A(!0),N.resolve(new Set(N.conflicts.flatMap((e,n)=>t.get(`keep_`+n)===`mine`?[n]:[])))},children:[(0,h.jsx)(`h2`,{children:`Есть две версии`}),(0,h.jsx)(`p`,{children:`Пока карточка была открыта, эти поля изменились. Выбери, что сохранить.`}),N.conflicts.map((e,t)=>(0,h.jsxs)(`fieldset`,{children:[(0,h.jsx)(`legend`,{children:_[e.key]||e.key}),(0,h.jsxs)(`label`,{children:[(0,h.jsx)(`input`,{defaultChecked:!0,name:`keep_`+t,value:`live`,type:`radio`}),` Сохранённая версия`]}),(0,h.jsx)(`pre`,{style:{whiteSpace:`pre-wrap`,overflowWrap:`anywhere`},children:y(e.key,e.current)}),(0,h.jsxs)(`label`,{children:[(0,h.jsx)(`input`,{name:`keep_`+t,value:`mine`,type:`radio`}),` Моя правка`]}),(0,h.jsx)(`pre`,{style:{whiteSpace:`pre-wrap`,overflowWrap:`anywhere`},children:y(e.key,e.after)})]},t)),(0,h.jsx)(`button`,{type:`submit`,disabled:k,children:k?`Сохраняю…`:`Сохранить выбор`})]})})]})}export{b as Pilot};