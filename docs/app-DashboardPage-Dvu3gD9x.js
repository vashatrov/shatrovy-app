import{D as e,S as t,T as n,_ as r,b as i,c as a,s as o,v as s,w as c,x as l,y as u}from"./app-core-CjCcxUnX.js";import{Pilot as d}from"./app-Pilot-DiLXdLCC.js";import{i as f,t as p}from"./app-journal-CnZGAK1r.js";var m=c(),h=`<!doctype html><html lang="ru"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:;"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Сегодня · Шатровы</title><style>
*{box-sizing:border-box}body{margin:0;background:#e9e9e3;color:#252923;font:16px -apple-system,BlinkMacSystemFont,Arial,sans-serif}main{max-width:740px;margin:auto;padding:24px 18px 48px;background:#f6f5f1;min-height:100vh}header,nav,.line,.controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,.line{justify-content:space-between}small,.muted{color:#62675e}h1{font-size:clamp(38px,7vw,54px);letter-spacing:-.06em;margin:24px 0 12px}h2{font-size:21px;letter-spacing:-.035em;margin:0 0 12px}h3{font-size:16px}nav{position:sticky;top:0;background:#343633;padding:4px;border-radius:16px;z-index:2;margin:16px 0}nav a{flex:1;text-align:center;padding:9px;color:white;text-decoration:none;border-radius:12px}nav a[aria-current=true]{background:white;color:#242823;font-weight:650}section,details.group{background:white;border-radius:26px;padding:18px;margin:12px 0;border:1px solid #e3e5db}.dark{background:#242823;color:white}.dark h2,.dark small{color:#d8fd83}button,select,input{font:inherit}button,select{border:1px solid #c7cbbc;background:#fff;color:#242823;border-radius:12px;padding:7px 10px}button{cursor:pointer}button[aria-pressed=true]{background:#d8fd83}.task{padding:10px 0;border-top:1px solid #aeb49e55}.task strong{display:block;margin-bottom:8px}.controls{gap:6px}.controls>*{font-size:14px}.line{padding:8px 0}.health{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px}.health article{background:#f1f3eb;border-radius:16px;padding:12px}.health b,.health small{display:block;margin-top:5px}.switch{display:block;padding:9px 0}.switch input{width:18px;height:18px;vertical-align:middle;accent-color:#537833}.moods{display:flex;flex-wrap:wrap;gap:6px}svg{display:block;width:100%;height:90px}summary{cursor:pointer;font-weight:700}footer{margin-top:16px;font-size:13px;color:#62675e}[hidden]{display:none!important}
[hidden] { display: none !important; }
#sections .health { grid-template-columns: repeat(2, minmax(0, 1fr)); }
#sections a { display: block; min-height: 44px; align-content: center; }

.today-clock { margin: -4px 0 16px; }
.task-filters { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:2px; padding:3px; border-radius:14px; background:#e9eee6; margin-bottom:12px; }
.task-filters label { position:relative; cursor:pointer; }
.task-filters input { position:absolute; width:1px; height:1px; opacity:0; }
.task-filters span { display:grid; place-items:center; min-height:44px; padding:4px; text-align:center; font-size:clamp(11px,3.2vw,14px); line-height:1.15; border-radius:11px; }
.task-filters input:checked + span { background:var(--surface); color:var(--green); font-weight:700; box-shadow:0 1px 3px #1f2c2420; }
.task-filters input:focus-visible + span { outline:2px solid var(--green); outline-offset:-2px; }
.task .controls button { min-height:44px; }
.task-check { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
.task-check input { width: 20px; height: 20px; accent-color: #b7dc64; }
.task.is-done strong, .event.is-past .event-heading { text-decoration: line-through; }
.event-heading { justify-content: flex-start; gap: 12px; }
.event-heading a { color: inherit; overflow-wrap: anywhere; }
.event.is-past .event-heading { opacity: .7; }
.event-detail { margin: 0 0 8px; white-space: pre-wrap; overflow-wrap: anywhere; }
.event-description { line-height:1.35; }
.event-description.is-collapsed { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; }
.event-description-toggle { display:block; min-height:44px; margin:-6px 0 0; padding:0; border:0; background:transparent; color:var(--ink); font:inherit; font-size:13px; font-weight:650; text-align:left; }
.event-description-toggle:hover { text-decoration:underline; }


:root { --ink:#1f2c24; --muted:#58665c; --green:#2d573b; --paper:#f3f5f0; --surface:#fff; --edge:#e2e8de; }
body { background:#e8ede6; color:var(--ink); }
main { max-width:540px; padding:24px clamp(16px,5vw,25px) 48px; background:var(--paper); }
header { font-size:12px; color:var(--muted); gap:4px 12px; }
header a { color:inherit; }
.day-heading { display:flex; align-items:center; justify-content:space-between; gap:16px; margin:26px 0 18px; }
.day-heading h1 { font-size:clamp(35px,10vw,46px); letter-spacing:-.05em; margin:3px 0 0; line-height:1.05; }
.today-clock { margin:0; color:var(--muted); text-transform:uppercase; font-weight:400; font-size:11px; line-height:1.4; }
.add-task { flex:none; width:44px; height:44px; padding:0; display:grid; place-items:center; border:0; border-radius:50%; background:var(--ink); color:#fff; font-size:30px; line-height:1; }
section { border-color:var(--edge); border-radius:22px; }
.day-summary { display:flex; justify-content:space-between; align-items:center; gap:16px; background:var(--green); border:0; color:#fff; padding:20px; margin:0 0 22px; }
.day-summary h2 { font-size:26px; margin:0 0 5px; }
.day-summary p { margin:0; color:#e0eddf; font-size:14px; }
.progress-ring { flex:none; width:64px; height:64px; border-radius:50%; display:grid; place-items:center; background:conic-gradient(#d8eda9 var(--done,0%),#628269 0); }
.progress-ring b { display:grid; place-items:center; width:54px; height:54px; border-radius:50%; background:var(--green); font-size:16px; }
.day-plan { background:transparent; padding:0; border:0; margin:0 0 20px; }
.plan-heading { display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px; }
.plan-heading h2 { margin:0; }
#plan-count { display:inline-grid; place-items:center; min-width:20px; height:20px; border-radius:99px; padding:0 5px; background:#e2ebdb; color:var(--green); font-size:12px; letter-spacing:0; vertical-align:2px; }
.plan-heading button:not(.add-task) { background:transparent; color:var(--green); border:0; min-height:44px; padding:0 0 0 6px; font-size:14px; white-space:nowrap; }
.plan-empty { background:var(--surface); border-radius:16px; padding:16px; margin:0; color:var(--muted); font-size:14px; line-height:1.4; }
.plan-task { border:0; border-radius:16px; padding:5px 12px 5px 4px; background:var(--surface); margin-bottom:7px; }
.plan-row { display:flex; align-items:flex-start; }
.plan-task .task-check { flex:none; width:44px; justify-content:center; cursor:pointer; }
.plan-task .task-check input { appearance:none; border:1.5px solid #879985; border-radius:50%; margin:0; background:#fff; cursor:pointer; display:grid; place-items:center; }
.plan-task .task-check input:checked { background:var(--green); border-color:var(--green); }
.plan-task .task-check input:checked::after { content:"✓"; color:#fff; font-size:13px; }
.plan-open { display:block; min-width:0; flex:1; min-height:44px; padding:5px 20px 5px 0; text-align:left; border:0; border-radius:0; font-size:15px; line-height:1.3; position:relative; overflow-wrap:anywhere; }
.plan-open::after { content:""; position:absolute; right:3px; top:16px; width:6px; height:6px; border:solid var(--muted); border-width:0 1.5px 1.5px 0; transform:rotate(45deg); }
.plan-open[aria-expanded="true"]::after { transform:rotate(225deg); top:20px; }
.plan-task strong { margin:0; }
.plan-task .task-detail { display:block; margin-top:4px; font-size:12px; line-height:1.4; }
.plan-task .controls { padding:3px 0 7px 44px; }
#task-picker { scroll-margin-top:12px; }
#latest.health { grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; margin-bottom:6px; }
#latest article { display:flex; flex-direction:column; gap:7px; padding:clamp(7px,2.1vw,12px); min-width:0; overflow-wrap:anywhere; }
#latest h3 { margin:0; font-size:clamp(13px,3.6vw,17px); letter-spacing:-.025em; }
#latest article b { margin:0; font-size:clamp(14px,4vw,20px); line-height:1.2; }
#latest .metric-detail { color:var(--muted); font-size:12px; line-height:1.35; }
#latest time { margin-top:auto; padding-top:4px; color:var(--muted); font-size:clamp(10px,2.8vw,12px); font-variant-numeric:tabular-nums; }

#dashboard-nav { position:sticky; top:0; z-index:4; margin:14px 0 0; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:2px; padding:3px; border-radius:14px; background:#e9eee6; }
#dashboard-nav a { display:grid; place-items:center; min-height:44px; padding:4px; color:var(--muted); font-size:clamp(12px,3.3vw,15px); }
#dashboard-nav a[aria-current="true"] { background:var(--surface); color:var(--green); font-weight:700; box-shadow:0 1px 3px #1f2c2420; }
.day-quote { margin:8px 0 0; color:var(--muted); font-size:14px; line-height:1.4; }
.habit-heading { margin:16px 0 8px; }
.habit-task { display:flex; align-items:center; min-height:48px; }
.habit-task.is-done .habit-title { text-decoration:line-through; color:var(--muted); }
.habit-source { margin-left:auto; padding-left:6px; color:var(--muted); font-size:.75rem; white-space:nowrap; }
#latest article { position:relative; }
.health-metric-link { position:absolute; inset:0; border:0; border-radius:inherit; background:transparent; color:inherit; padding:0; }
.health-metric-link:focus-visible { outline:2px solid var(--preset-ring); outline-offset:-2px; }
.health-metric-open { padding-inline-start:4px; color:var(--muted); font-size:.8em; }
.health-metric-done { display:inline-grid; place-items:center; width:17px; height:17px; margin-inline-start:4px; border-radius:50%; background:#294436; color:#b6d9c0; vertical-align:middle; }
html[data-theme="light"] .health-metric-done { background:#dcece0; color:#24583b; }
.health-metric-done svg { width:12px; height:12px; }


.period-range { color:var(--muted); font-size:13px; margin:8px 0 14px; }
.plan-heading { flex-wrap:wrap; }
.plan-tools { display:flex; align-items:center; gap:7px; margin-inline-start:auto; }

.habit-heading { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.habit-heading h3 { margin:0; }
.habit-heading a, .habits-back { display:inline-flex; align-items:center; min-height:44px; color:var(--green); font-size:14px; }
.habit-form { display:flex; align-items:flex-end; flex-wrap:wrap; gap:8px; }
.habit-form label { display:grid; gap:5px; flex:1 1 155px; min-width:0; }
.habit-form input { width:100%; min-height:44px; padding:8px 10px; border:1px solid var(--edge); border-radius:10px; }
.habit-form button { min-height:44px; }
.habit-editor-row { padding:12px 0; border-top:1px solid var(--edge); }
#habit-editor { margin-top:14px; }
.plan-task .status-select { min-height:34px; max-width:100%; padding:4px 8px; background:#e9eee6; border-color:#dbe5d8; color:var(--green); border-radius:8px; font-size:13px; }
#latest.health { grid-template-columns:minmax(0,1fr); }
#latest article { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:5px 12px; align-items:start; padding:12px; }
#latest article h3 { grid-column:1; grid-row:1; }
#latest article b { grid-column:2; grid-row:1; text-align:right; }
#latest .metric-detail { grid-column:1; }
#latest time { grid-column:2; grid-row:2; text-align:right; margin:0; padding:0; }

.add-task svg { width:24px; height:24px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; }
.board-filters { grid-template-columns:repeat(auto-fit,minmax(78px,1fr)); }
.board-card { margin:8px 0; padding:13px 15px 4px; background:var(--surface); border-radius:14px; border:1px solid var(--edge); }
.board-card summary, .board-card button, .board-title { cursor:pointer; }
.board-title { display:block; min-height:32px; width:100%; padding:0; text-align:left; font-weight:700; overflow-wrap:anywhere; }
.board-card button, .board-card select, .event-add { border:0; background:transparent; color:var(--green); }
.board-card .task-detail { display:block; margin:4px 0; white-space:pre-line; overflow-wrap:anywhere; }
.board-actions { display:flex; align-items:center; flex-wrap:wrap; gap:4px 13px; }
.board-actions > * { min-height:44px; padding:0; font-size:13px; }
.event-add { min-height:40px; padding:0; font-size:13px; }
#task-editor { width:min(calc(100% - 24px),460px); max-height:85dvh; padding:18px; border:1px solid var(--edge); border-radius:18px; color:var(--ink); }
#task-editor::backdrop { background:#162b1e70; }
.edit-task { display:grid; gap:12px; }
.edit-task label { display:grid; gap:5px; font-size:14px; }
.edit-task :is(input,textarea,select) { width:100%; min-width:0; font:inherit; border:1px solid var(--edge); border-radius:8px; padding:8px; }
.editor-actions { position:sticky; bottom:0; display:flex; justify-content:space-between; gap:8px; background:white; padding:6px 0; }
.editor-actions button { min-height:44px; }
.editor-actions button[type="submit"] { background:var(--green); color:white; }
#latest article { position:relative; isolation:isolate; overflow:hidden; }
#latest .metric-trend { position:absolute; inset:auto 0 0; z-index:-1; width:100%; height:80%; color:#66896a; opacity:.17; pointer-events:none; }
#latest .metric-note { grid-column:1 / -1; margin:4px 0 0; color:var(--ink); font-size:13px; line-height:1.4; }

#dashboard-nav { grid-template-columns:repeat(2,minmax(0,1fr)); }
#picker .picker-toolbar { position:sticky; top:50px; z-index:3; display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; background:var(--paper); }
.picker-toolbar button { min-height:44px; background:var(--green); color:#fff; }
.day-plan { background:var(--surface); padding:14px; border:1px solid var(--edge); }
.day-plan .plan-task, .habits-card .habit-task { background:var(--paper); }
.plan-task .plan-open { background:transparent; }
.event-heading { flex-wrap:nowrap; align-items:baseline; }
.event-heading b { flex:none; }
.event-heading a { flex:1; min-width:0; text-decoration:none; }
.event-heading a:focus-visible, .event-heading a:hover { text-decoration:underline; }
.event-link-icon { display:inline; margin-inline-start:.35em; color:var(--muted); font-size:.8em; }
#other-help { color:var(--muted); font-size:14px; line-height:1.4; }
.edit-task .new-task-check { display:flex; align-items:center; gap:8px; }
.edit-task .new-task-check input { width:20px; }
.plan-celebration { margin:8px 0 0; color:#e7f8bd; font-weight:700; font-size:14px; }
.day-summary.is-celebrating .progress-ring { animation:plan-success 540ms ease-out; }
@keyframes plan-success { 0%,100% { transform:scale(1); } 45% { transform:scale(1.13); } }
@media (prefers-reduced-motion:reduce) { .day-summary.is-celebrating .progress-ring { animation:none; } }

section { border-radius:30px; }
.plan-task, .board-card, #latest article, .plan-empty, .health article { border-radius:22px; }
.card-count { display:inline-grid; place-items:center; min-width:20px; height:20px; border-radius:99px; padding:0 5px; background:#e2ebdb; color:var(--green); font-size:12px; vertical-align:2px; }
.plan-heading .add-task { position:relative; isolation:isolate; width:24px; height:24px; background:transparent; color:white; }
.plan-heading .add-task::before { content:""; position:absolute; inset:0; border-radius:50%; background:var(--ink); z-index:-1; }
.plan-heading .add-task::after { content:""; position:absolute; inset:-10px; }
.plan-heading .add-task svg { width:16px; height:16px; }
.picker-heading, .calendar-heading { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.picker-heading { margin:12px 0; }
.picker-heading h1, .calendar-heading h2 { margin:0; }
#progress > .task-filters { position:sticky; top:58px; z-index:3; margin-top:8px; }
.calendar-heading { flex-wrap:wrap; margin-bottom:8px; }
#calendar-card { touch-action:pan-y; }
.event-heading { padding:5px 0 0; }
.event-add { min-height:32px; display:inline-flex; align-items:center; }
.event + .event { margin-top:5px; }
.stat-note, .habit-legend { color:var(--muted); font-size:13px; }
.habit-legend { display:flex; gap:14px; flex-wrap:wrap; }
.habit-legend span:first-child { color:var(--green); }
.habit-stat + .habit-stat { margin-top:16px; }
.habit-stat h3 { margin:0; }
.habit-stat .line { padding:0 0 6px; }
.habit-grid { display:grid; grid-template-columns:repeat(var(--columns), minmax(0,1fr)); gap:3px; }
.habit-grid span { display:grid; place-items:center; height:var(--cell-height,14px); border-radius:3px; background:#edf0e9; color:#4e6253; font-size:11px; }
.habit-grid .checked { background:#467451; color:#fff; }
.chart-scroll { overflow-x:auto; }
.chart-scroll svg { max-width:none; height:108px; }
.chart-scroll text { fill:var(--muted); font-family:inherit; font-size:10px; }

.day-plan { padding:18px; margin:12px 0; }
.day-plan .plan-heading { margin-bottom:12px; }
#plan > :last-child, #plan-habits > :last-child { margin-bottom:0; }
.card-heading { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px; }
.card-heading h2 { margin:0; }
.settings-icon { display:grid; place-items:center; width:44px; height:44px; flex:none; margin:-8px -8px -8px 0; border-radius:50%; color:var(--green); }
.settings-icon:hover { background:var(--paper); }
.settings-icon svg { width:21px; height:21px; fill:none; stroke:currentColor; stroke-width:1.55; stroke-linejoin:round; }
.calendar-dots { display:flex; justify-content:center; gap:6px; margin-top:12px; }
.calendar-dots span { width:7px; height:7px; border-radius:50%; background:#cbd7ca; }
.calendar-dots span.active { background:var(--green); }
.mood-stat + .mood-stat { margin-top:10px; }
.mood-stat .line { padding:0 0 4px; }
.mood-stat progress { display:block; appearance:none; width:100%; height:6px; border:0; border-radius:99px; overflow:hidden; background:#e9eee6; color:#467451; }
.mood-stat progress::-webkit-progress-bar { background:#e9eee6; }
.mood-stat progress::-webkit-progress-value { background:#467451; border-radius:99px; }
.mood-stat progress::-moz-progress-bar { background:#467451; border-radius:99px; }
.habit-grid button { display:grid; place-items:center; min-width:0; height:var(--cell-height,14px); margin:0; padding:0; border:0; border-radius:3px; background:#edf0e9; color:#4e6253; font-size:11px; }
.habit-grid button:focus-visible { outline:2px solid var(--green); outline-offset:1px; }
.habit-grid.is-year { grid-template-columns:repeat(21,minmax(0,1fr)); }
.habit-grid.is-year button { min-height:16px; }
@media (max-width:380px) { .habit-grid.is-year { grid-template-columns:repeat(15,minmax(0,1fr)); } }
.chart-frame { display:grid; grid-template-columns:36px minmax(0,1fr); align-items:start; }
.chart-frame .chart-axis { width:36px; height:108px; }
.chart-frame text { fill:var(--muted); font:10px system-ui,sans-serif; }
.chart-frame .chart-gridline { stroke:#dce4da; stroke-width:1; }
/*
Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url(data:font/woff2;base64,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) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url(data:font/woff2;base64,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) format('woff2');
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}
/* shadcn b1HXvpohs · Rhea / Neutral */
:root {
  --preset-background: oklch(1 0 0);
  --preset-foreground: oklch(0.145 0 0);
  --preset-card: oklch(1 0 0);
  --preset-card-foreground: oklch(0.145 0 0);
  --preset-popover: oklch(1 0 0);
  --preset-primary: oklch(0.205 0 0);
  --preset-primary-foreground: oklch(0.985 0 0);
  --preset-secondary: oklch(0.97 0 0);
  --preset-muted: oklch(0.97 0 0);
  --preset-muted-foreground: oklch(0.556 0 0);
  --preset-accent: oklch(0.97 0 0);
  --preset-border: oklch(0.922 0 0);
  --preset-input: oklch(0.922 0 0);
  --preset-ring: oklch(0.708 0 0);
  --preset-chart-1: oklch(0.879 0.169 91.605);
  --preset-chart-2: oklch(0.769 0.188 70.08);
  --preset-chart-3: oklch(0.666 0.179 58.318);
  --preset-chart-4: oklch(0.555 0.163 48.998);
  --preset-chart-5: oklch(0.473 0.137 46.201);
  --preset-radius: 0.625rem;
  --ink:var(--preset-foreground);
  --muted:var(--preset-muted-foreground);
  --green:var(--preset-primary);
  --paper:var(--preset-muted);
  --surface:var(--preset-card);
  --edge:var(--preset-border);
  --card-radius:min(calc(var(--preset-radius) + 1rem), 24px);
  color-scheme:light;
}
:root[data-theme="dark"] {
  color-scheme:dark;
  --preset-background: #0a0a0a;
  --preset-foreground: oklch(0.985 0 0);
  --preset-card: oklch(0.205 0 0);
  --preset-card-foreground: oklch(0.985 0 0);
  --preset-popover: oklch(0.205 0 0);
  --preset-primary: oklch(0.922 0 0);
  --preset-primary-foreground: oklch(0.205 0 0);
  --preset-secondary: oklch(0.269 0 0);
  --preset-muted: oklch(0.269 0 0);
  --preset-muted-foreground: oklch(0.708 0 0);
  --preset-accent: oklch(0.269 0 0);
  --preset-border: oklch(1 0 0 / 10%);
  --preset-input: oklch(1 0 0 / 15%);
  --preset-ring: oklch(0.556 0 0);
  --preset-chart-1: oklch(0.879 0.169 91.605);
  --preset-chart-2: oklch(0.769 0.188 70.08);
  --preset-chart-3: oklch(0.666 0.179 58.318);
  --preset-chart-4: oklch(0.555 0.163 48.998);
  --preset-chart-5: oklch(0.473 0.137 46.201);
}
body { background:var(--paper); color:var(--ink); font-family:Inter,system-ui,sans-serif; }
main { background:var(--preset-background); }
h1, h2, h3 { font-family:inherit; }
section, .day-plan { background:var(--surface); color:var(--preset-card-foreground); border:1px solid var(--edge); border-radius:var(--card-radius); padding:20px; box-shadow:0 1px 2px color-mix(in oklch,var(--ink) 5%,transparent); }
section h2 { font-size:clamp(18px,4.7vw,21px); font-weight:650; letter-spacing:-.03em; }
.day-summary, .day-summary .progress-ring b { background:var(--preset-primary); color:var(--preset-primary-foreground); }
.day-summary { border-color:transparent; }
.day-summary p { color:inherit; }
.day-summary h2 { font-size:26px; }
.progress-ring { background:conic-gradient(var(--preset-chart-2) var(--done,0%),color-mix(in oklch,var(--preset-primary-foreground) 25%,var(--preset-primary)) 0); }
#dashboard-nav, .task-filters, .plan-task, .day-plan .plan-task, .habits-card .habit-task, #latest article, .health article, .habit-grid button { background:var(--preset-secondary); }
#dashboard-nav a, .board-card button, .board-card select, .event-add, .settings-icon, .habits-back { color:var(--ink); }
#dashboard-nav a[aria-current="true"], .task-filters input:checked + span { background:var(--surface); color:var(--ink); box-shadow:0 1px 3px color-mix(in oklch,var(--ink) 12%,transparent); }
button, select, .habit-form input, .edit-task :is(input,textarea,select) { border-color:var(--preset-input); border-radius:var(--preset-radius); background:var(--preset-background); color:var(--ink); }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline:2px solid var(--preset-ring); outline-offset:2px; }
button[aria-pressed="true"], .plan-task .status-select { background:var(--preset-accent); color:var(--ink); border-color:var(--edge); }
.plan-task .task-check input { border-color:var(--preset-ring); background:var(--surface); }
.plan-task .task-check input:checked, .habit-grid .checked, .editor-actions button[type="submit"], .add-task { background:var(--preset-primary); color:var(--preset-primary-foreground); }
.plan-task .task-check input:checked::after { color:var(--preset-primary-foreground); }
.plan-heading .add-task { background:transparent; }
.plan-heading .add-task::before { background:var(--preset-primary); }
#plan-count, .card-count { background:var(--preset-accent); color:var(--ink); }
.board-card, .plan-task, #latest article, .health article, .plan-empty { border-radius:calc(var(--preset-radius) + .375rem); }
#task-editor, .editor-actions { background:var(--preset-popover); color:var(--ink); }
#picker .picker-toolbar { background:var(--preset-background); }
.calendar-dots span { background:var(--preset-ring); }
.calendar-dots span.active { background:var(--preset-primary); }
.habit-grid button { color:var(--muted); }
.habit-grid button.checked { color:var(--preset-primary-foreground); }
.mood-stat progress, .mood-stat progress::-webkit-progress-bar { background:var(--preset-secondary); }
.mood-stat progress::-webkit-progress-value { background:var(--preset-chart-3); }
.mood-stat progress::-moz-progress-bar { background:var(--preset-chart-3); }
#latest .metric-trend { color:var(--preset-chart-3); opacity:.24; }
.chart-frame .chart-gridline { stroke:var(--edge); }
.chart-frame{position:relative}
.chart-point-touch{fill:transparent;pointer-events:all}
.chart-point{cursor:pointer;outline:none}
.chart-point:is(:focus-visible,[aria-pressed=true]) .chart-point-dot{stroke:var(--ink);stroke-width:2}
.chart-point-result{position:absolute;inset:1px 5px auto auto;z-index:1;pointer-events:none;max-width:85%;overflow-wrap:anywhere;padding:4px 8px;border:1px solid var(--edge);border-radius:8px;background:var(--surface);color:var(--ink);font-size:12px;font-weight:650;}

small, .muted, footer { color:var(--muted); }


.chart-stat { margin:0 0 10px; }
.chart-stat small { display:block; font-size:12px; }
.chart-stat strong { display:block; margin:4px 0; font-size:24px; letter-spacing:-.03em; }
.chart-stat p { margin:0; color:var(--muted); font-size:13px; line-height:1.45; }
.run-record { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,.8fr) minmax(0,.9fr); gap:12px; align-items:baseline; padding:9px 0; border-bottom:1px solid var(--edge); font-size:13px; font-variant-numeric:tabular-nums; }
.run-record:last-child { border-bottom:0; }
.run-record strong, .run-record span { text-align:right; }
.run-record span { color:var(--muted); }
#calendar-card.is-dragging { cursor:grabbing; user-select:none; }

html { overflow:hidden; }
body { background:var(--preset-background); }
main { min-height:0; padding-top:2px; padding-bottom:16px; }
#dashboard-nav, #progress > .task-filters, #picker .picker-toolbar {
  position:relative;
  top:0;
  transform:translateY(var(--dashboard-pin,0px));
}
#task-editor {
  position:fixed; inset:auto; top:calc(var(--dashboard-scroll, 0px) + 12px);
  left:50%; transform:translateX(-50%); margin:0;
  --task-editor-height: max(1px, calc(var(--dashboard-viewport, 540px) - 24px));
  max-height:var(--task-editor-height);padding:0;overflow:hidden;
}
#task-editor form {display:flex;flex-direction:column;gap:0;max-height:calc(var(--task-editor-height) - 2px);overflow:hidden;}
#task-editor h2 {flex:none;margin:0;padding:12px 16px 6px;}
#task-editor .editor-body {display:grid;gap:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain;scroll-padding-block:8px;padding:5px 16px 10px;}
#task-editor .editor-actions {flex:none;padding:6px 16px 10px;}
#task-editor :is(input,textarea,select) {font-size:16px;
}

#dashboard-save-status:not([hidden]) { position:sticky; bottom:0; z-index:5; border:1px solid var(--preset-border); background:var(--surface); padding:12px; border-radius:12px; }

.metric-source { display:block; margin:4px 0; color:var(--muted); font-size:12px; }
#latest .metric-source { grid-column:1 / -1; margin:0; }
#plots .metric-source { margin-bottom:12px; }
#deeds-slot iframe { width:100%; display:block; border:0; }
#deeds-legacy:not([hidden]) { display:inline-block; margin:4px 0 15px; }
#dashboard-blocks { display:flow-root; }
#dashboard-blocks h2 { touch-action:none; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; }
.dashboard-order-handle { display:inline-grid; place-items:center; vertical-align:middle; width:36px; height:36px; margin:-8px 0 -8px 3px; border:0; border-radius:8px; background:transparent; color:inherit; opacity:.72; cursor:grab; touch-action:none; }
.dashboard-order-handle:is(:hover,:focus-visible) { opacity:1; background:var(--preset-secondary); }
.dashboard-order-handle svg { width:16px; height:18px; fill:currentColor; }
.dashboard-order-menu { display:flex; flex-wrap:wrap; gap:6px; margin:4px 0 10px; }
.dashboard-order-menu button { min-height:40px; border-radius:9px; border:1px solid var(--preset-border); padding:4px 8px; color:inherit; background:var(--preset-secondary); }
#dashboard-blocks .block-grabbed { outline:2px solid #ff9900; opacity:.82; }
#dashboard-blocks .block-drop-before { box-shadow:0 -4px 0 #ff9900; }
#dashboard-blocks .block-drop-after { box-shadow:0 4px 0 #ff9900; }
.dashboard-order-status { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }

:root[data-appearance] {
  --preset-background:var(--ui-bg); --preset-foreground:var(--ui-text);
  --preset-card:var(--ui-card); --preset-card-foreground:var(--ui-text); --preset-popover:var(--ui-card);
  --preset-primary:var(--ui-accent); --preset-primary-foreground:var(--ui-on);
  --preset-secondary:var(--ui-field); --preset-muted:var(--ui-field); --preset-muted-foreground:var(--ui-muted);
  --preset-accent:color-mix(in srgb,var(--ui-card),var(--ui-accent) 16%);
  --preset-border:var(--ui-line); --preset-input:var(--ui-line); --preset-ring:var(--ui-accent);
  --preset-chart-2:var(--ui-accent); --preset-chart-3:var(--ui-accent); --preset-chart-4:var(--ui-accent);
  --preset-radius:12px; --card-radius:28px;
}
:root[data-appearance] .day-summary, :root[data-appearance] .day-summary .progress-ring b { background:var(--ui-card); color:var(--ui-text); }
:root[data-appearance] .day-summary { border:1px solid var(--ui-line); }
:root[data-appearance] .day-summary .progress-ring {
  background:conic-gradient(var(--ui-accent) var(--done,0%),color-mix(in srgb,var(--ui-text) 36%,var(--ui-card)) 0);
}
#home :is(.day-summary,.day-plan), #dashboard-blocks > section { padding-block-start:28px; }
@media(max-width:440px) {
  #home :is(.day-summary,.day-plan), #dashboard-blocks > section { padding:24px 16px 16px; }
}
#plan-count, .card-count { min-width:22px; height:22px; border-radius:99px; vertical-align:middle; font-variant-numeric:tabular-nums; }
#dashboard-plan-column { display: contents; }
 .desktop-dashboard-title, .desktop-add-today { display:none; }
.day-profile { flex:none; width:44px; height:44px; border:0; border-radius:50%; background:var(--preset-secondary); font-weight:700; cursor:pointer; }
.day-progress-link { display:flex; align-items:center; justify-content:space-between; gap:10px; min-height:52px; margin:12px 0; padding:0 18px; border:1px solid var(--edge); border-radius:22px; background:var(--surface); color:var(--ink); font-weight:650; text-decoration:none; }
:root[data-desktop-browser] :is(.day-profile, .day-progress-link) { display:none; }
:root:not([data-desktop-browser]) .day-heading { margin:0 0 12px; }
:root:not([data-desktop-browser]) .day-heading h1 { font-size:clamp(25px,7.7vw,34px); letter-spacing:-.03em; line-height:1.15; margin:0; overflow-wrap:anywhere; }
:root:not([data-desktop-browser]) .today-clock { font-size:14px; text-transform:none; }
:root:not([data-desktop-browser]) .today-clock time { display:inline-block; }
:root:not([data-desktop-browser]) .today-clock time::first-letter { text-transform:uppercase; }
:root:not([data-desktop-browser]) .day-quote { display:none; }
:root:not([data-desktop-browser]) main:has(> #home:not([hidden])) > #dashboard-nav { display:none; }
:root[data-desktop-browser] .desktop-add-today {
  display:flex; align-items:center; gap:7px; min-height:40px; padding:6px 12px;
  background:var(--ui-accent); color:var(--ui-on); border:0; border-radius:12px; font:inherit; font-weight:680; cursor:pointer;
}
:root[data-desktop-browser] .desktop-add-today:focus-visible { outline:2px solid var(--ui-accent); outline-offset:3px; }
:root[data-desktop-browser] .desktop-dashboard-title { display:block; }
:root[data-desktop-browser] #dashboard-greeting { display:none; }
:root[data-desktop-browser] main { max-width: 1470px; padding: 6px clamp(24px, 3.2vw, 44px) 25px; }
:root[data-desktop-browser] #dashboard-nav { width: max-content; min-width: 235px; margin-block: 4px 16px; }
:root[data-desktop-browser] .day-heading { margin-top: 12px; }
:root[data-desktop-browser] #task-editor {
  left: auto; right: 12px; transform: none; width: min(410px, calc(100% - 24px));
}
@media(min-width: 700px) {
  :root[data-desktop-browser] #home:not([hidden]) {
    display: grid; grid-template-columns: minmax(0, 1.42fr) minmax(255px, 1fr);
    gap: 14px 16px; align-items: start;
  }
  :root[data-desktop-browser] #home > .day-heading { grid-column: 1 / -1; margin: 0 0 5px; }
  :root[data-desktop-browser] #dashboard-plan-column { display: block; min-width: 0; }
  :root[data-desktop-browser] #dashboard-blocks { min-width: 0; margin: 0; }
  :root[data-desktop-browser] #dashboard-blocks > section:first-child { margin-top: 0; }
  :root[data-desktop-browser] #latest { grid-template-columns: repeat(2, minmax(0,1fr)); }
  :root[data-desktop-browser] #plots { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 14px; align-items: start; }
  :root[data-desktop-browser] #plots > section { min-width: 0; margin: 0; }
}
</style>
<main><nav id="dashboard-nav" aria-label="Дашборд">
  <a href="#home">Сегодня</a><a href="#progress">Прогресс</a>
</nav><div id="home"><div class="day-heading">
  <div><p class="today-clock"><time id="today-clock"></time></p><h1 class="desktop-dashboard-title">Дашборд</h1><h1 id="dashboard-greeting">Привет!</h1><p class="day-quote" id="day-quote"></p></div>
  <button type="button" class="day-profile" id="day-profile" aria-label="Профиль"></button>
  <button type="button" class="desktop-add-today" id="desktop-add-today"><span aria-hidden="true">＋</span> Добавить на сегодня</button>
</div>
<div id="dashboard-plan-column"><div id="deeds-slot" hidden></div>
<a id="deeds-legacy" class="habits-back" href="#picker" hidden>Старый список задач</a>
<section class="day-summary" aria-labelledby="summary-title">
  <div><h2 id="summary-title">План на день</h2><p id="plan-summary" aria-live="polite"></p><p id="plan-success" class="plan-celebration" hidden>✓ Всё сделано!</p></div>
  <div class="progress-ring" id="plan-ring" aria-hidden="true"><b id="plan-percent"></b></div>
</section>
<section class="day-plan" aria-labelledby="day-plan-title">
  <div class="plan-heading"><h2 id="day-plan-title">Дела на сегодня <span id="plan-count"></span></h2><div class="plan-tools"><button class="add-task" type="button" data-choose aria-label="Выбрать дело на сегодня"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></div>
  <div id="plan"></div></section></div>
<a id="day-progress-link" class="day-progress-link" href="#progress">Прогресс <small>Неделя, месяц, год</small></a>
<div id="dashboard-blocks"><section class="habits-card" aria-labelledby="habits-card-title" data-dashboard-block="habits">
  <div class="card-heading"><h2 id="habits-card-title">Привычки <span class="card-count" id="habit-count"></span></h2>
  <a class="settings-icon" href="#habits" aria-label="Настроить привычки"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3h4l.5 2.4 2 .9 2.1-1.3 2 3.5-1.8 1.6v2.3l1.8 1.6-2 3.5-2.1-1.3-2 .9-.5 2.4h-4l-.5-2.4-2-.9-2.1 1.3-2-3.5 1.8-1.6v-2.3L3.4 8.5l2-3.5 2.1 1.3 2-.9z" transform="translate(0 1)"/><circle cx="12" cy="12" r="3"/></svg></a></div>
  <div id="plan-habits"></div>
</section>
<section aria-labelledby="mood-title" data-dashboard-block="mood"><div class="card-heading"><h2 id="mood-title">Что чувствуешь сегодня?</h2>
  <a class="settings-icon" href="#mood-settings" aria-label="Настроить настроения"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3h4l.5 2.4 2 .9 2.1-1.3 2 3.5-1.8 1.6v2.3l1.8 1.6-2 3.5-2.1-1.3-2 .9-.5 2.4h-4l-.5-2.4-2-.9-2.1 1.3-2-3.5 1.8-1.6v-2.3L3.4 8.5l2-3.5 2.1 1.3 2-.9z" transform="translate(0 1)"/><circle cx="12" cy="12" r="3"/></svg></a></div>
  <div class="moods" id="moods"></div></section>
<section id="calendar-card" data-dashboard-block="calendar" tabindex="0" aria-label="Календарь. Свайп или стрелки влево и вправо">
  <div class="calendar-heading"><h2>Календарь</h2><small id="calendar-label"></small></div>
  <div id="events" aria-live="polite"></div><div class="calendar-dots" aria-hidden="true"><span id="calendar-dot-today"></span><span id="calendar-dot-tomorrow"></span></div>
</section><section id="shooting-section" data-dashboard-block="shooting" hidden><h2>Съёмки</h2><div id="shootings"></div></section><section data-dashboard-block="health"><div class="card-heading"><h2>Здоровье</h2><button class="settings-icon" type="button" id="open-health-preview" aria-label="Открыть дневники здоровья" title="Открыть дневники здоровья">↗</button></div><div class="health" id="latest"></div><small>Источник · журнал «Здоровье»</small></section></div><p id="dashboard-order-status" class="dashboard-order-status" role="status"></p></div>
<div id="picker" hidden>
  <div class="picker-toolbar"><a class="habits-back" href="#home">← Сегодня</a></div><div class="picker-heading"><h1>Задачи</h1><button class="add-task" type="button" data-new-task aria-label="Новая задача"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
  <div class="task-filters board-filters" role="group" aria-label="Статус задач">
    <label><input type="radio" name="task-filter" value="0"><span>Бэклог</span></label>
    <label><input type="radio" name="task-filter" value="1" checked><span>Взять в работу</span></label>
    <label><input type="radio" name="task-filter" value="2"><span>В процессе</span></label>
    <label><input type="radio" name="task-filter" value="3"><span>Сделанное</span></label>
    <label><input type="radio" name="task-filter" value="4"><span>Ещё статусы</span></label>
  </div>
  <p id="other-help" hidden>Здесь задачи со статусами «Сегодня» из прежней доски, «Отмена» и «Архив».</p><div id="groups"></div>
</div>
<dialog id="task-editor" aria-labelledby="editor-heading">
  <form id="edit-task" class="edit-task">
    <h2 id="editor-heading">Карточка задачи</h2>
    <input name="id" type="hidden"><div class="editor-body">
    <label>Название<input name="title" required maxlength="250"></label>
    <label>Описание<textarea name="description" rows="4"></textarea></label>
    <label>Статус<select name="stage"></select></label>
    <label>Дедлайн<input name="deadline" type="date"></label>
    <label>Срочность<select name="priority"></select></label>
    <label>Тип задачи<select name="kind"></select></label><label id="new-task-plan" class="new-task-check"><input name="today" type="checkbox"> Взять на сегодня</label>
    </div><div class="editor-actions"><button type="button" data-close-editor>Закрыть</button><button type="submit">Сохранить</button></div>
  </form>
</dialog>
<div id="habits" hidden>
  <a class="habits-back" href="#home">← Сегодня</a>
  <h1>Привычки</h1>
  <section aria-label="Настроить привычки">
    <form id="new-habit" class="habit-form">
      <label>Новая привычка<input name="title" required maxlength="80"></label>
      <button type="submit">Добавить</button>
    </form>
    <div id="habit-editor"></div>
  </section>
</div>
<div id="mood-settings" hidden>
  <a class="habits-back" href="#home">← Сегодня</a><h1>Настроения</h1>
  <section><form id="new-mood" class="habit-form"><label>Эмодзи и название<input name="title" required maxlength="45" placeholder="Например, ✨ Вдохновение"></label><button type="submit">Добавить</button></form>
  <div id="mood-editor"></div></section>
</div>
<div id="progress" hidden><h1>Прогресс</h1>
<div class="task-filters" role="group" aria-label="Период статистики">
  <label><input type="radio" name="progress-period" value="7" checked><span>Неделя</span></label>
  <label><input type="radio" name="progress-period" value="30"><span>Месяц</span></label>
  <label><input type="radio" name="progress-period" value="365"><span>Год</span></label>
</div>
<p class="period-range" id="period-range"></p>
<section><h2>Привычки</h2><p class="habit-legend"><span>■ Отмечено</span><span>□ Нет отметки</span></p><div id="habit-stats"></div></section>
<section><h2>Настроение</h2><div id="counts"></div></section><div id="plots"></div></div><footer>Изменения дел и отметок сохраняются в «Шатровых».</footer><div id="dashboard-save-status" hidden><span id="dashboard-save-message" role="status"></span> <button type="button" id="dashboard-save-retry" hidden>Повторить</button></div></main>
<script>
window.addEventListener('message', function initialize(event) {
  if (event.source !== parent || event.data?.type !== 'dashboard:init' || !event.ports[0]) return;
  window.removeEventListener('message', initialize);
  const channel = event.ports[0];
  document.documentElement.toggleAttribute('data-desktop-browser',event.data.desktop===true);
  document.getElementById('open-health-preview').onclick = () => channel.postMessage({type:'open-health-preview'});
  const source = event.data.snapshot;
  syncAppearance(event.data.appearance);
  const dashboardMain = document.querySelector('main');
  const dialog = document.getElementById('task-editor');
  new MutationObserver(() => channel.postMessage({type:'overlay', open:dialog.open}))
    .observe(dialog, {attributes:true, attributeFilter:['open']});
  const notifySize = () => {
    const contentHeight = dashboardMain.getBoundingClientRect().height;
    const dialogBottom = dialog.open ? dialog.getBoundingClientRect().bottom + 12 : 0;
    channel.postMessage({type:'resize', height:Math.max(contentHeight, dialogBottom)});
  };
  let deedsFrame, viewport={offset:0,height:500}, deedsHeight=0, deedsAccess='loading', deedsCalendar=null;
  document.getElementById('desktop-add-today').onclick=()=>{
    if(deedsFrame?.getClientRects().length){
      deedsFrame.contentWindow?.postMessage({type:'deeds:host-quick-add'},'*');
    }else{
      document.querySelector('.day-plan [data-choose]')?.click();
    }
  };
  addEventListener('message',e=>{
    if(!deedsFrame||e.source!==deedsFrame.contentWindow||e.data?.type!=='deeds:calendar-state'||!Array.isArray(e.data.tasks))return;
    const next=new Map(e.data.tasks.map(t=>[t.eventId,t]));
    if(deedsCalendar&&deedsCalendar.size===next.size&&[...next].every(([id,t])=>{
      const old=deedsCalendar.get(id);return old?.planned===t.planned&&old?.done===t.done&&old?.inactive===t.inactive;
    }))return;
    deedsCalendar=next;
    renderEvents();
  });
  initDashboardBlockOrder();

  function initDashboardBlockOrder() {
    const group=document.getElementById('dashboard-blocks'), fallback=['calendar','habits','mood','shooting','health'];
    const names={calendar:'Календарь',habits:'Привычки',mood:'Настроение',shooting:'Съёмки',health:'Здоровье'};
    const map=new Map([...group.children].map(el=>[el.dataset.dashboardBlock,el]));
    const pref=event.data.blockOrder;
    let order=Array.isArray(pref)?[...new Set([...pref.filter(k=>map.has(k)),...fallback])]:fallback;
    let drag=null,suppress=0,menu=null;
    function arrange(){for(const key of order)group.append(map.get(key));}
    function visible(){return order.filter(k=>!map.get(k).hidden);}
    function move(a,b,after){
      if(a===b||!map.has(a)||!map.has(b))return;
      const next=order.filter(k=>k!==a);next.splice(next.indexOf(b)+Number(after),0,a);
      if(next.join(',')===order.join(','))return;
      order=next;arrange();channel.postMessage({type:'block-order',order});
      document.getElementById('dashboard-order-status').textContent=names[a]+': позиция '+(visible().indexOf(a)+1);
    }
    function closeMenu(){if(menu){menu.handle.setAttribute('aria-expanded','false');menu.node.remove();menu=null;}}
    for(const [key,el] of map){
      const title=el.querySelector('h2'),handle=document.createElement('button');
      handle.type='button';handle.className='dashboard-order-handle';
      handle.setAttribute('aria-label','Переместить блок «'+names[key]+'»');handle.setAttribute('aria-expanded','false');
      handle.title='Зажми и перетащи или нажми, чтобы выбрать направление';
      handle.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true">'+[4,8,12].flatMap(y=>[6,10].map(x=>'<circle cx="'+x+'" cy="'+y+'" r="1.25"/>')).join('')+'</svg>';
      title.append(handle);
      handle.addEventListener('click',()=>{
        if(Date.now()<suppress)return;
        if(menu?.handle===handle){closeMenu();return;}closeMenu();
        const node=document.createElement('div');node.className='dashboard-order-menu';node.setAttribute('role','group');node.setAttribute('aria-label','Порядок блока');
        const list=visible(),i=list.indexOf(key);
        for(const [dir,label] of [[-1,'Выше'],[1,'Ниже']]){
          const button=document.createElement('button');button.type='button';button.textContent=label;button.disabled=!list[i+dir];
          button.onclick=()=>{closeMenu();move(key,list[i+dir],dir>0);handle.focus({preventScroll:true});};
          node.append(button);
        }
        el.insertBefore(node,el.children[1]??null);handle.setAttribute('aria-expanded','true');menu={handle,node};
      });
    }
    function aim(g){
      const peers=visible().filter(k=>k!==g.key).map(k=>map.get(k));if(!peers.length)return;
      const mid=e=>{const r=e.getBoundingClientRect();return r.top+r.height/2;};
      g.target?.classList.remove('block-drop-before','block-drop-after');
      g.target=peers.find(el=>g.clientY<mid(el))??peers.at(-1);
      g.after=g.clientY>=mid(g.target);g.target.classList.add(g.after?'block-drop-after':'block-drop-before');
    }
    function tick(now){
      const g=drag;if(!g?.active)return;
      if(now-(g.lastScroll||0)>32){
        const top=viewport.offset,bottom=top+viewport.height,y=g.visibleY+top,gap=65;
        const dy=y<top+gap?-(top+gap-y)/5:y>bottom-gap?(y-bottom+gap)/5:0;
        if(dy&&g.hasMoved){channel.postMessage({type:'block-scroll',dy});g.lastScroll=now;}
      }
      g.clientY=g.visibleY+viewport.offset;aim(g);g.frame=requestAnimationFrame(tick);
    }
    group.addEventListener('pointerdown',e=>{
      const title=e.target.closest('h2');if(!title||!e.isPrimary||e.button!==0||drag)return;
      const el=title.closest('[data-dashboard-block]');
      const g={id:e.pointerId,x:e.clientX,y:e.clientY,clientY:e.clientY,visibleY:e.clientY-viewport.offset,key:el.dataset.dashboardBlock,el,active:false};
      drag=g;g.timer=setTimeout(()=>{if(drag!==g)return;closeMenu();g.active=true;g.el.classList.add('block-grabbed');g.frame=requestAnimationFrame(tick);},360);
    });
    document.addEventListener('pointermove',e=>{
      const g=drag;if(!g||e.pointerId!==g.id)return;
      const distance=Math.hypot(e.clientX-g.x,e.clientY-g.y);
      if(!g.active&&distance>10){clearTimeout(g.timer);drag=null;return;}
      g.clientY=e.clientY;g.visibleY=e.clientY-viewport.offset;g.hasMoved=distance>12;
    });
    function finish(e,drop){
      const g=drag;if(!g||e.pointerId!==g.id)return;
      drag=null;clearTimeout(g.timer);cancelAnimationFrame(g.frame);
      g.el.classList.remove('block-grabbed');g.target?.classList.remove('block-drop-before','block-drop-after');
      if(g.active){suppress=Date.now()+450;if(drop&&g.hasMoved&&g.target)move(g.key,g.target.dataset.dashboardBlock,g.after);}
    }
    document.addEventListener('pointerup',e=>finish(e,true));
    document.addEventListener('pointercancel',e=>finish(e,false));
    group.addEventListener('contextmenu',e=>{if(e.target.closest('h2'))e.preventDefault();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
    arrange();
  }
  const syncDeeds=()=>{
    if(!deedsFrame||!deedsHeight||!deedsFrame.getClientRects().length)return;
    const rect=deedsFrame.getBoundingClientRect();
    const top=Math.max(rect.top,viewport.offset);
    const bottom=Math.min(rect.bottom,viewport.offset+viewport.height);
    deedsFrame.contentWindow?.postMessage({type:'deeds:host-viewport',top:Math.max(0,top-rect.top),height:Math.max(0,bottom-top),keyboard:viewport.keyboard===true,desktop:viewport.desktop===true},'*');
  };
  function mountDeeds(message,inner){
    if(!inner||typeof message.html!=='string')return;
    const slot=document.getElementById('deeds-slot');
    const frame=document.createElement('iframe');
    frame.title='Дела на сегодня';
    frame.setAttribute('sandbox','allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox');
    frame.height=deedsHeight||360;
    frame.addEventListener('load',()=>{
      frame.contentWindow.postMessage(message.init,'*',[inner]);
    },{once:true});
    frame.srcdoc=message.html;
    slot.replaceChildren(frame);
    deedsFrame=frame;
  }
  function sizeDeeds(height){
    if(!deedsFrame||!Number.isFinite(height))return;
    deedsHeight=height;
    deedsFrame.height=height;
    document.getElementById('deeds-slot').hidden=false;
    document.getElementById('deeds-legacy').hidden=false;
    document.querySelector('.day-summary').hidden=true;
    document.querySelector('.day-plan').hidden=true;
    syncDeeds();
  }
  const observer = new ResizeObserver(notifySize);
  observer.observe(dashboardMain);
  observer.observe(dialog);
const moscowDay = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Moscow'});
const dayCutoff = 7 * 60 * 60 * 1000;
const dashboardDay = now => moscowDay.format(new Date(now.getTime() - dayCutoff));
let day = dashboardDay(new Date());
const $=id=>document.getElementById(id),stages=['Backlog (все задачи)','Взять в работу','В процессе 🤝','Сделано 🙌'],labels=['Бэклог','Взять в работу','В процессе','Сделано'],moods=['🙂 Радость','😌 Спокойствие','⚡ Энергия','😴 Усталость','🌧 Грусть'];
const state = {days: {}, changes: {}, ...event.data.state};
$('dashboard-greeting').textContent = 'Привет, ' + event.data.name + '!';
$('day-profile').textContent = String(event.data.name).trim().charAt(0).toUpperCase();
$('day-profile').onclick = () => channel.postMessage({type:'open-profile'});

const edits = state.taskEdits ??= {};
const localTasks = state.localTasks ??= [];
const tasks = [...source.tasks, ...localTasks];
const extraStages = ['Сегодня', 'Отмена', 'Архив'];
const taskStages = [...stages, ...extraStages];
const taskLabels = [...labels, ...extraStages];
const titleOf = ([id, title]) => edits[id]?.title ?? title;
const detailsOf = ([id]) => ({...source.taskDetails[id], ...edits[id]});
let periodDays = 7;
function inPeriod(value) {
  const elapsed = (Date.parse(day) - Date.parse(value)) / 86400000;
  return elapsed >= 0 && elapsed < periodDays;
}
let entry;
const habitSettings = state.habits ??= [['read', 'Читал вслух'], ['meal', 'Приёмы пищи записаны']];
const journalDefaults = [
  ['journal-sleep', 'Сон записан', 'sleep', ['сон','записал сон','внёс сон','отметил сон']],
  ['journal-weight', 'Вес записан', 'weight', ['вес','записал вес','внёс вес','отметил вес']],
  ['journal-run', 'Пробежка записана', 'run', ['бег','пробежка','бег записан','записал бег','записал пробежку','отметил бег']],
];
const journalKinds = Object.create(null);
const habitTitle = title => String(title).toLocaleLowerCase('ru').replace(/[^а-яёa-z0-9]+/g,' ').trim();
for (const [id,title,kind,aliases] of journalDefaults) {
  const match = habitSettings.find(row => row[0] === id || row[3] === kind) ??
    habitSettings.find(row => row[0] === kind || [habitTitle(title), ...aliases].includes(habitTitle(row[1])));
  if (match) {
    // Reuse a corresponding manual habit rather than add a second row.
    match[3] = kind;
    journalKinds[match[0]] = kind;
  } else {
    habitSettings.push([id,title,false,kind]);
    journalKinds[id] = kind;
  }
}
let healthDays = {};
function journalHabit(id) { return Object.hasOwn(journalKinds, id); }
function journalHas(id, value) { return Boolean(healthDays[journalKinds[id]]?.has(value)); }
function habitDone(id, value = day) {
  const row = state.days[value];
  const manual = Boolean(row?.habitChecks?.[id] ?? row?.[id]);
  return journalHabit(id) ? row?.journalHabitChecks?.[id] ?? (manual || journalHas(id,value)) : manual;
}
function setHabitDone(id, value, done) {
  const row = state.days[value] ??= {plan:[], moods:[]};
  const history = row.habitChecks ??= {read:Boolean(row.read), meal:Boolean(row.meal)};
  if (!journalHabit(id)) { history[id] = done; return; }
  const override = row.journalHabitChecks ??= {};
  const fallback = Boolean(history[id] ?? row[id]) || journalHas(id,value);
  if (done === fallback) delete override[id];
  else override[id] = done;
}

const activeHabits = () => habitSettings.filter(([, , archived]) => !archived);
let wasComplete;
function openDay() {
  entry = state.days[day] ??= {plan:[], moods:[]};
  wasComplete = undefined;
  for (const id of entry.plan) {
    const original = tasks.find(task => task[0] === id)?.[2];
    if (!state.changes[id] && stages.slice(0,2).includes(original)) {
      state.changes[id] = {stage:stages[2],previous:original,date:day};
    }
  }
}
openDay();
const quotes = [
  'У дня может быть один главный шаг.',
  'Маленькое дело тоже двигает вперёд.',
  'Оставь время на то, что хочется запомнить.',
  'Начать можно с самого простого.',
  'В плане дня есть место для паузы.',
  'Несколько спокойных минут меняют ритм дня.',
  'Хороший день складывается из обычных дел.',
];
let quoteDay;
function updateQuote(now) {
  const today = dashboardDay(now);
  if (today === quoteDay) return;
  quoteDay = today;
  const quoteIndex = Math.floor(Date.parse(today) / 86400000 * 2654435761 % 2147483647) % quotes.length;
  $('day-quote').textContent = '«' + quotes[quoteIndex] + '»';
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const status=t=>state.changes[t[0]]?.stage||t[2];
const date=d=>d.slice(0,10).split('-').reverse().join('.');
const time=n=>n==null?'—':Math.floor(n)+':'+String(Math.round((n%1)*100)).padStart(2,'0');
let activeFilter = 1;
let openTask = null;

function renderTask(t, inPlan = false) {
  const [id] = t;
  const title = titleOf(t);
  const stage = taskStages.indexOf(status(t));
  const planned = entry.plan.includes(id);
  const completed = stage === stages.length - 1;
  if (inPlan) {
    const expanded = openTask === id;
    const options = taskLabels.map((label, index) =>
      '<option value="' + index + '"' + (index === stage ? ' disabled' : '') + '>' +
      label + (index === stage ? ' · сейчас' : '') + '</option>'
    ).join('');
    const statusPicker = '<select class="status-select" data-set-stage="' + id +
      '" aria-label="Сменить статус: ' + esc(title) + '">' +
      '<option value="" selected disabled>Сменить статус</option>' + options + '</select>';
    const details = detailsOf(t);
    const description = String(details.description || '').trim();
    const meta = [
      details.kind, details.priority, details.deadline && 'До ' + date(details.deadline),
    ].filter(Boolean);
    const subtitles = [description, meta.join(' · ')].filter(Boolean).map(text =>
      '<small class="task-detail">' + esc(text) + '</small>'
    ).join('');
    return '<article class="task plan-task' + (completed ? ' is-done' : '') + '">' +
      '<div class="plan-row"><label class="task-check"><input type="checkbox" data-complete="' + id +
      '" aria-label="Выполнено: ' + esc(title) + '"' + (completed ? ' checked' : '') + '></label>' +
      '<button class="plan-open" type="button" data-open-task="' + id + '" aria-expanded="' + expanded +
      '" aria-controls="actions-' + id + '"><strong>' + esc(title) + '</strong>' + subtitles + '</button></div><div class="controls" id="actions-' + id + '"' +
      (expanded ? '' : ' hidden') + '>' + statusPicker + '</div></article>';
  }
  const details = detailsOf(t);
  const info = [details.kind, details.priority, details.deadline && 'До ' + date(details.deadline)].filter(Boolean);
  return '<article class="board-card"><button class="board-title" type="button" data-edit-task="' + esc(id) + '">' +
    esc(title) + '</button>' + [info.join(' · '), details.description].filter(Boolean).map(value =>
      '<small class="task-detail">' + esc(value) + '</small>'
    ).join('') + '<div class="board-actions"><select data-set-stage="' + esc(id) + '" aria-label="Переместить: ' +
    esc(title) + '"><option value="" selected disabled>Переместить</option>' +
    taskLabels.map((label, index) => '<option value="' + index + '"' + (index === stage ? ' disabled' : '') +
      '>' + label + '</option>').join('') + '</select><button type="button" data-plan="' + esc(id) + '">' +
    (planned ? 'Убрать из плана' : 'Взять на сегодня') + '</button></div></article>';
}

function boardContent() {
  const rows = tasks.filter(task => activeFilter === 4 ? extraStages.includes(status(task)) : status(task) === stages[activeFilter]);
  if (!rows.length) return '<p>Пока пусто</p>';
  if (activeFilter !== 3) return rows.map(task => renderTask(task)).join('');
  const groups = new Map();
  for (const task of rows) {
    const completedOn = state.changes[task[0]]?.date || task[3] || '';
    if (!groups.has(completedOn)) groups.set(completedOn, []);
    groups.get(completedOn).push(task);
  }
  return [...groups.entries()].sort(([a],[b]) => b.localeCompare(a)).map(([d, rows]) =>
    '<h2>' + (d ? date(d) : 'Дата выполнения неизвестна') + '</h2>' +
    rows.map(task => renderTask(task)).join('')
  ).join('');
}

function editTask(id) {
  const row = tasks.find(task => task[0] === id);
  const details = row ? detailsOf(row) : {};
  const form = $('edit-task');
  const field = name => form.elements.namedItem(name);
  $('editor-heading').textContent = row ? 'Карточка задачи' : 'Новая задача';
  $('new-task-plan').hidden = Boolean(row);
  field('today').checked = false;
  for (const [name, value] of Object.entries({id, title:row ? titleOf(row) : '', description:details.description,
    deadline:details.deadline?.slice(0,10)})) field(name).value = value ?? '';
  for (const [name, choices, current] of [
    ['stage', taskStages, row ? status(row) : stages[activeFilter < 3 ? activeFilter : 0]], ['priority', ['',...source.priorities], details.priority],
    ['kind', ['',...source.kinds], details.kind],
  ]) {
    field(name).innerHTML = [...new Set([...choices, current || ''])].map(value =>
      '<option value="' + esc(value) + '">' + esc(name === 'stage' ? taskLabels[taskStages.indexOf(value)] : value || 'Без значения') + '</option>'
    ).join('');
    field(name).value = current || '';
  }
  $('task-editor').showModal();
}

function renderPlanSummary(planned, habits) {
  const completed = planned.filter(t => status(t) === stages.at(-1)).length;
  const total = planned.length + habits.length;
  const totalDone = completed + habits.filter(([id]) => habitDone(id)).length;
  const complete = total > 0 && totalDone === total;
  const percent = total ? Math.round(totalDone / total * 100) : 0;
  const summary = $('plan-success');
  summary.hidden = !complete;
  const summaryCard = summary.closest('.day-summary');
  if (complete !== wasComplete) summaryCard.classList.toggle('is-celebrating', complete && wasComplete === false);
  wasComplete = complete;
  $('plan-summary').textContent = 'Выполнено ' + totalDone + ' из ' + total;
  $('plan-ring').style.setProperty('--done', percent + '%');
  $('plan-percent').textContent = percent + '%';
  $('plan-count').textContent = planned.length;
}
function renderHabitList(habits) {
  $('habit-count').textContent = habits.length;
  $('plan-habits').innerHTML = habits.map(([id, title]) => {
    const complete = habitDone(id);
    const fromJournal = journalHabit(id) && complete && entry.journalHabitChecks?.[id] !== true && journalHas(id,day);
    return '<label class="plan-task habit-task' + (complete ? ' is-done' : '') + '">' +
      '<span class="task-check"><input type="checkbox" data-habit="' + esc(id) + '"' +
      (complete ? ' checked' : '') +
      '></span><span class="habit-title">' + esc(title) + '</span>' +
      (fromJournal ? '<small class="habit-source">Из журнала</small>' : '') + '</label>';
  }).join('');
}
function render() {
  const planned = tasks.filter(t => entry.plan.includes(t[0]));
  const habits = activeHabits();
  renderPlanSummary(planned, habits);
  renderHabitList(habits);
  $('plan').innerHTML = planned.map(t => renderTask(t, true)).join('');
  $('groups').innerHTML = boardContent();
  $('other-help').hidden = activeFilter !== 4;
  renderEvents();
  document.querySelectorAll('input[name="task-filter"]').forEach(input => {
    input.checked = Number(input.value) === activeFilter;
  });
  $('habit-editor').innerHTML = habitSettings.map(([id, title, archived]) =>
    '<div class="habit-editor-row">' + (archived
      ? '<div class="line"><span>' + esc(title) + '</span><button type="button" data-archive-habit="' + id + '">Вернуть</button></div>'
      : '<form class="habit-form" data-edit-habit="' + id + '"><label>Название<input name="title" required maxlength="80" value="' +
        esc(title) + '"></label><button type="submit">Сохранить</button><button type="button" data-archive-habit="' +
        id + '">Убрать</button></form>') + '</div>'
  ).join('');
  renderMoodSettings();
  renderHabitStats();

}
const moodSettings = state.moodSettings ??= moods.map((title, index) => [index, title]);
function renderMoodSettings() {
  const active = moodSettings.filter(([, , archived]) => !archived);
  $('moods').innerHTML = active.map(([id, title]) =>
    '<button type="button" data-mood="' + id + '" aria-pressed="' + entry.moods.includes(id) + '">' + esc(title) + '</button>'
  ).join('') || '<p>Добавь настроение в настройках.</p>';
  const entries = Object.entries(state.days).filter(([date]) => inPeriod(date));
  const counts = moodSettings.map(([id, title, archived]) => ({
    title, archived, count: entries.filter(([, entry]) => entry.moods?.includes(id)).length,
  })).filter(item => !item.archived || item.count);
  const max = Math.max(1, ...counts.map(item => item.count));
  $('counts').innerHTML = counts.map(({title, count}) =>
    '<div class="mood-stat"><div class="line"><span>' + esc(title) + '</span><b>Дней: ' + count +
    '</b></div><progress aria-label="' + esc(title) + '" value="' + count + '" max="' + max + '"></progress></div>'
  ).join('') || '<p>Пока нет отметок.</p>';
  $('mood-editor').innerHTML = moodSettings.map(([id, title, archived]) =>
    '<div class="habit-editor-row">' + (archived
      ? '<div class="line"><span>' + esc(title) + '</span><button type="button" data-archive-mood="' + id + '">Вернуть</button></div>'
      : '<form class="habit-form" data-edit-mood="' + id + '"><label>Эмодзи и название<input name="title" required maxlength="45" value="' +
        esc(title) + '"></label><button type="submit">Сохранить</button><button type="button" data-archive-mood="' + id + '">Убрать</button></form>') + '</div>'
  ).join('');
}

function shiftDay(value, offset) {
  return new Date(Date.parse(value) + offset * 86400000).toISOString().slice(0,10);
}

function renderHabitStats() {
  const dates = Array.from({length:periodDays}, (_, index) => shiftDay(day, index + 1 - periodDays));
  $('habit-stats').innerHTML = habitSettings.map(([id, title, archived]) => {
    const days = dates.map(value => habitDone(id,value));
    const total = days.filter(Boolean).length;
    if (archived && !total) return '';
    const cells = dates.map((value, index) => {
      const label = title + ' · ' + date(value) + ' · ' + (days[index] ? 'Отмечено' : 'Нет отметки');
      return '<button type="button" class="' + (days[index] ? 'checked' : '') + '" data-habit-date="' + value +
        '" data-stat-habit="' + esc(id) + '"' +
        ' aria-pressed="' + days[index] + '" aria-label="' + esc(label) +
        '" title="' + esc(label) + '">' + (periodDays === 7 ? Number(value.slice(-2)) : '') + '</button>';
    }).join('');
    return '<div class="habit-stat"><div class="line"><h3>' + esc(title) + '</h3><small>' + total + ' из ' +
      periodDays + ' дней</small></div><div class="habit-grid' + (periodDays === 365 ? ' is-year' : '') +
      '" style="--columns:' + (periodDays === 7 ? 7 : 15) + ';--cell-height:' + (periodDays === 7 ? 34 : 18) +
      'px" role="group" aria-label="' + esc(title) + ' по дням">' + cells + '</div></div>';
  }).join('') || '<p>Добавь привычку, чтобы видеть отметки.</p>';
}

function toggle(a,v){return a.includes(v)?a.filter(x=>x!==v):[...a,v]}
function save() {
  render();
  channel.postMessage({type:'save',state});
}
function moveTask(id, stage) {
  const task = tasks.find(row => row[0] === id);
  if (stage !== status(task)) state.changes[id] = {stage, previous: status(task), date: day};
  save();
}

document.onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const {plan, mood, choose, archiveHabit, archiveMood, habitDate, statHabit, editTask: editId, newTask, closeEditor, addEvent, openTask: selectedTask} = button.dataset;
  if (button.dataset.openHealth) {
    channel.postMessage({type:'open-health-preview',kind:button.dataset.openHealth});
  } else if (choose !== undefined) {
    navigate('picker');
  } else if (newTask !== undefined) {
    editTask('');
  } else if (habitDate && statHabit && inPeriod(habitDate)) {
    setHabitDone(statHabit,habitDate,!habitDone(statHabit,habitDate));
    save();
    document.querySelectorAll('[data-habit-date]').forEach(cell => {
      if (cell.dataset.habitDate === habitDate && cell.dataset.statHabit === statHabit) cell.focus({preventScroll:true});
    });
  } else if (archiveMood !== undefined) {
    const item = moodSettings.find(([id]) => String(id) === archiveMood);
    item[2] = !item[2];
    save();
  } else if (editId) {
    editTask(editId);
  } else if (closeEditor !== undefined) {
    $('task-editor').close();
  } else if (addEvent !== undefined) {
    const event = todayEvents()[Number(addEvent)];
    if (!event) return;
    if (deedsAccess === 'enabled') {
      if (!deedsCalendar || !deedsFrame) return;
      const time = event.start.length===10 ? 'Весь день' :
        calendarTime.format(new Date(event.start)) + '–' + calendarTime.format(new Date(event.end));
      channel.postMessage({type:'scroll-to-top'});
      deedsFrame.contentWindow?.postMessage({type:'deeds:calendar-event',event:{id:event.id,title:event.title,time,url:event.url}},'*');
      return;
    }
    if (deedsAccess !== 'off') return;
    const id = eventTaskId(event);
    if (!tasks.some(task => task[0] === id)) {
      const row = [id, event.title, stages[2]];
      tasks.push(row);
      localTasks.push(row);
      edits[id] = {kind:'Календарь', description:event.description || event.location || ''};
    }
    if (!entry.plan.includes(id)) entry.plan.push(id);
    save();
  } else if (selectedTask) {
    openTask = openTask === selectedTask ? null : selectedTask;
    render();
    document.querySelector('[data-open-task="' + selectedTask + '"]')?.focus({preventScroll:true});
  } else if (plan) {
    const adding = !entry.plan.includes(plan);
    entry.plan = toggle(entry.plan, plan);
    if (adding && status(tasks.find(task => task[0] === plan)) !== stages[3]) moveTask(plan, stages[2]);
    else save();
  } else if (archiveHabit) {
    const habit = habitSettings.find(([id]) => id === archiveHabit);
    habit[2] = !habit[2];
    save();
  } else if (mood !== undefined) {
    entry.moods = toggle(entry.moods, moodSettings.find(([id]) => String(id) === mood)[0]);
    save();
  }
};
document.onsubmit = event => {
  const form = event.target;
  if (form.id === 'edit-task') {
    event.preventDefault();
    const field = name => form.elements.namedItem(name);
    const title = field('title').value.trim();
    if (!title) { field('title').focus(); return; }
    const existing = field('id').value;
    const id = existing || 'task-' + crypto.randomUUID();
    let stage = field('stage').value;
    if (!existing) {
      if (field('today').checked) {
        stage = stages[2];
        entry.plan.push(id);
      }
      const row = [id,title,stage];
      localTasks.push(row);
      tasks.push(row);
      if (stage === stages[3]) state.changes[id] = {stage,date:day};
    }
    edits[id] = {title, ...Object.fromEntries(['description','deadline','priority','kind'].map(name =>
      [name, field(name).value.trim()]
    ))};
    $('task-editor').close();
    moveTask(id, field('stage').value);
    return;
  }
  const moodId = form.dataset.editMood;
  if (moodId !== undefined || form.id === 'new-mood') {
    event.preventDefault();
    const field = form.elements.namedItem('title');
    const title = field.value.trim();
    if (!title) { field.focus(); return; }
    if (moodId !== undefined) moodSettings.find(([id]) => String(id) === moodId)[1] = title;
    else { moodSettings.push(['mood-' + crypto.randomUUID(),title]); form.reset(); }
    save();
    return;
  }
  const id = form.dataset.editHabit;
  if (!id && form.id !== 'new-habit') return;
  event.preventDefault();
  const field = form.elements.namedItem('title');
  const title = field.value.trim();
  if (!title) { field.focus(); return; }
  if (id) habitSettings.find(([habitId]) => habitId === id)[1] = title;
  else {
    habitSettings.push(['habit-' + crypto.randomUUID(), title]);
    form.reset();
  }
  save();
};
document.onchange = event => {
  const input = event.target;
  const id = input.dataset.complete;
  if (id) {
    const previous = state.changes[id]?.previous;
    const original = tasks.find(row => row[0] === id)?.[2];
    const restore = [previous, original].find(stage => stages.slice(0, -1).includes(stage));
    moveTask(id, input.checked ? stages.at(-1) : restore ?? stages[2]);
  } else if (input.dataset.setStage && input.value !== '') {
    moveTask(input.dataset.setStage, taskStages[Number(input.value)]);
  } else if (input.name === 'task-filter') {
    activeFilter = Number(input.value);
    render();
  } else if (input.name === 'progress-period') {
    periodDays = Number(input.value);
    render();
    renderPlots();
  } else {
    const habit = input.dataset.habit;
    if (habit) {
      setHabitDone(habit,day,input.checked);
      save();
      Array.from($('plan-habits').querySelectorAll('[data-habit]')).find(el=>el.dataset.habit===habit)?.focus({preventScroll:true});
    }
  }
};

const moscow = {timeZone: 'Europe/Moscow'};
const calendarTime = new Intl.DateTimeFormat('ru', {...moscow, hour: '2-digit', minute: '2-digit'});
const headingShort = new Intl.DateTimeFormat('ru', {timeZone:'Europe/Moscow', weekday:'short', day:'numeric', month:'long'});
const headingTime = new Intl.DateTimeFormat('ru', {
  ...moscow, weekday: 'long', day: 'numeric', month: 'long',
});
const calendarMidnight = value => Date.parse(value + 'T00:00:00+03:00');
const calendarInstant = value => value.length === 10 ? calendarMidnight(value) : Date.parse(value);
let calendarResult;
function eventsFor(value) {
  if (calendarResult?.day !== day) return [];
  const start = calendarMidnight(value);
  const end = calendarMidnight(shiftDay(value,1));
  return calendarResult.events.filter(event => calendarInstant(event.start) < end && calendarInstant(event.end) > start)
    .sort((a,b) => calendarInstant(a.start) - calendarInstant(b.start));
}
const todayEvents = () => eventsFor(day);
const eventTaskId = event => 'calendar-' + String(event.id).replace(/[^a-zA-Z0-9_-]/g, '_');
let calendarOffset = 0;
const expandedCalendarEvents = new Set();
const shownEvents = () => eventsFor(shiftDay(day,calendarOffset));
function showCalendarDay(offset) {
  calendarOffset = offset;
  renderEvents();
}
function calendarDetail(text) {
  return text.replace(/\\[([^\\]]*)\\]\\(https?:\\/\\/[^\\s)]+\\)/gi, '$1')
    .replace(/(?:https?:\\/\\/|www\\.)[^\\s<>\\[\\]()]*/gi, '')
    .replace(/\\[\\s*\\]|\\(\\s*\\)|<\\s*>/g, '')
    .split('\\n').map(line => line.trim()).filter(Boolean).join('\\n');
}
function eventRow(event, index) {
  const allDay = event.start.length === 10;
  const shownDay = shiftDay(day,calendarOffset);
  const startsBefore = calendarInstant(event.start) < calendarMidnight(shownDay);
  const endsAfter = calendarInstant(event.end) >= calendarMidnight(shiftDay(shownDay,1));
  const start = allDay ? '' : calendarTime.format(new Date(event.start));
  const end = allDay ? '' : calendarTime.format(new Date(event.end));
  const timeLabel = allDay || (startsBefore && endsAfter) ? 'Весь день' :
    startsBefore ? 'До ' + end : endsAfter ? 'С ' + start : start + '–' + end;
  const endAt = new Date(calendarInstant(event.end)).toISOString();
  const title = esc(event.title);
  const link = /^https:\\/\\/calendar\\.google\\.com\\//.test(event.url)
    ? '<a href="' + esc(event.url) + '" target="_blank" rel="noopener noreferrer">' + title + '<span class="event-link-icon" aria-hidden="true">↗</span></a>'
    : '<span>' + title + '</span>';
  const location = calendarDetail(event.location || '');
  const description = calendarDetail(event.description || '');
  const open = expandedCalendarEvents.has(event.id);
  const descriptionId = 'event-description-' + index;
  const details = (location ? '<p class="event-detail">' + esc(location) + '</p>' : '') + (description ?
    '<p class="event-detail event-description' + (open ? '' : ' is-collapsed') + '" id="' + descriptionId + '">' + esc(description) + '</p>' +
    '<button class="event-description-toggle" type="button" aria-controls="' + descriptionId + '" aria-expanded="' + open +
    '" data-expand-event="' + index + '" hidden>' + (open ? 'Свернуть' : 'Развернуть') + '</button>' : '');
  const button = label => '<button class="event-add" type="button" data-add-event="' + index + '">' + label + '</button>';
  const linked=deedsCalendar?.get(event.id);
  let action='';
  if (!calendarOffset) {
    if (deedsAccess==='off') action=entry.plan.includes(eventTaskId(event)) ? '<small>В плане на сегодня</small>' : button('Добавить в план');
    else if(deedsAccess==='error') action='<small>Дела временно недоступны.</small>';
    else if(deedsAccess==='enabled'&&deedsCalendar) action=linked?.inactive ? '<small>'+(linked.inactive==='archived'?'Задача в архиве.':'Задача отменена.')+'</small>'+button('Открыть задачу') : linked?.done ? '<small>Задача выполнена.</small>'+button('Открыть задачу') :
      linked?.planned ? '<small>В плане на сегодня</small>'+button('Открыть задачу') : button('Добавить в план');
  }
  return '<article class="event" data-end="' + esc(endAt) + '"><div class="line event-heading"><b>' +
    timeLabel + '</b>' + link + '</div>' + details + action + '</article>';
}
function renderEvents() {
  $('events').innerHTML = shownEvents().map(eventRow).join('') ||
    (calendarResult === undefined ? 'Обновляем календарь…' :
      calendarResult?.day !== day ? 'Google Календарь временно недоступен.' : 'На этот день событий нет.');
  $('calendar-label').textContent = calendarOffset ? 'Завтра' : 'Сегодня';
  $('calendar-dot-today').classList.toggle('active', !calendarOffset);
  $('calendar-dot-tomorrow').classList.toggle('active', Boolean(calendarOffset));
  markPastEvents(new Date());
  measureCalendarDescriptions();
}
function measureCalendarDescriptions() {
  $('events').querySelectorAll('[data-expand-event]').forEach(button => {
    const description = $(button.getAttribute('aria-controls'));
    if (!description.getClientRects().length) return;
    const collapsed = button.getAttribute('aria-expanded') === 'false';
    description.classList.remove('is-collapsed');
    const height = description.getBoundingClientRect().height;
    description.classList.add('is-collapsed');
    const overflows = height > description.getBoundingClientRect().height + 1;
    description.classList.toggle('is-collapsed', collapsed);
    button.hidden = !overflows && collapsed;
  });
}
let calendarWidth = 0;
new ResizeObserver(([entry]) => {
  const width = entry.contentRect.width;
  if (width === calendarWidth) return;
  calendarWidth = width;
  if (width > 0) requestAnimationFrame(measureCalendarDescriptions);
}).observe($('events'));
$('events').addEventListener('click', event => {
  const button = event.target.closest('[data-expand-event]');
  if (!button) return;
  const item = shownEvents()[Number(button.dataset.expandEvent)];
  if (!item) return;
  const expand = button.getAttribute('aria-expanded') === 'false';
  if (expand) expandedCalendarEvents.add(item.id);
  else expandedCalendarEvents.delete(item.id);
  button.setAttribute('aria-expanded', String(expand));
  button.textContent = expand ? 'Свернуть' : 'Развернуть';
  $(button.getAttribute('aria-controls')).classList.toggle('is-collapsed', !expand);
  if (!expand) measureCalendarDescriptions();
});
$('calendar-card').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showCalendarDay(event.key === 'ArrowRight' ? 1 : 0);
  }
});
let swipeStart;
$('calendar-card').addEventListener('touchstart', event => {
  if (event.target.closest('h2,button,a')) return;
  const touch = event.changedTouches[0];
  swipeStart = [touch.clientX, touch.clientY];
}, {passive:true});
$('calendar-card').addEventListener('touchend', event => {
  if (!swipeStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - swipeStart[0];
  const dy = touch.clientY - swipeStart[1];
  swipeStart = null;
  if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) showCalendarDay(dx < 0 ? 1 : 0);
}, {passive:true});
const calendarCard = $('calendar-card');
let mouseStart;
let ignoreCalendarClickUntil = 0;
calendarCard.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('h2,button,a')) return;
  mouseStart = {x:event.clientX, y:event.clientY};
});
window.addEventListener('pointermove', event => {
  if (!mouseStart) return;
  if (Math.abs(event.clientX - mouseStart.x) > 12) calendarCard.classList.add('is-dragging');
});
window.addEventListener('pointerup', event => {
  if (!mouseStart || event.pointerType !== 'mouse') return;
  const dx = event.clientX - mouseStart.x;
  const dy = event.clientY - mouseStart.y;
  mouseStart = null;
  calendarCard.classList.remove('is-dragging');
  if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    ignoreCalendarClickUntil = Date.now() + 180;
    showCalendarDay(dx < 0 ? 1 : 0);
  }
});
window.addEventListener('pointercancel', () => {
  mouseStart = null;
  calendarCard.classList.remove('is-dragging');
});
calendarCard.addEventListener('click', event => {
  if (Date.now() >= ignoreCalendarClickUntil) return;
  event.preventDefault();
  event.stopPropagation();
}, true);
calendarCard.addEventListener('dragstart', event => event.preventDefault());
let wheelTotal = 0;
let wheelLast = 0;
calendarCard.addEventListener('wheel', event => {
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  event.preventDefault();
  const now = Date.now();
  if (now - wheelLast > 180) wheelTotal = 0;
  wheelLast = now;
  wheelTotal += event.deltaX * (event.deltaMode === 1 ? 16 : 1);
  if (Math.abs(wheelTotal) >= 36) {
    showCalendarDay(wheelTotal > 0 ? 1 : 0);
    wheelTotal = 0;
  }
}, {passive:false});

function markPastEvents(now) {
  document.querySelectorAll('.event').forEach(row => {
    row.classList.toggle('is-past', Date.parse(row.dataset.end) <= now.getTime());
  });
}

function updateClock(now = new Date()) {
  const nextDay = dashboardDay(now);
  if (nextDay !== day) {
    day = nextDay;
    openDay();
    calendarOffset = 0;
    calendarResult = undefined;
    channel.postMessage({type:'refresh-calendar'});
    channel.postMessage({type:'refresh-health'});
    openTask = null;
    render();
    renderPlots();
    renderHealth();
  }
  updateQuote(now);
  const clock = $('today-clock');
  clock.dateTime = now.toISOString();
  const headingDay = new Date(now.getTime() - dayCutoff);
  clock.textContent = document.documentElement.hasAttribute('data-desktop-browser')
    ? headingTime.format(headingDay) + ' · ' + calendarTime.format(now) : headingShort.format(headingDay);
  markPastEvents(now);
}
updateClock();
setInterval(updateClock, 15000);
const shootRows = rows => rows.map(({d, title, status}) =>
  '<div class="line"><span>' + esc(title || 'Съёмка') + '</span><small>' +
  date(d) + (status ? ' · ' + esc(status) : '') + '</small></div>'
).join('');
$('shooting-section').hidden = !source.upcomingShootings.length;
$('shootings').innerHTML = shootRows(source.upcomingShootings);
const measurement = (value, unit) => value.toLocaleString('ru') + ' ' + unit;
const sleepDuration = value => Math.floor(value) + ' ч ' + Math.round((value % 1) * 100) + ' мин';
const runMinutes = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
const runDetails = row => [
  row.seconds == null ? '' : runMinutes(row.seconds) + ' мин',
  row.paceSeconds == null ? '' : runMinutes(row.paceSeconds) + ' мин/км',
].filter(Boolean);
const series = [
  ['Сон','час',source.sleep,r=>r.v,r=>[sleepDuration(r.v),r.state].filter(Boolean).join(' · '),'sleep'],
  ['Вес','кг',source.weight,r=>r.v,r=>measurement(r.v, 'кг'),'weight'],
  ['Бег','км',source.run,r=>r.km,r=>[measurement(r.km, 'км'),...runDetails(r)].join(' · '),'run'],
];
const healthStatus = {sleep:'loading', weight:'loading', run:'loading', food:'loading'};
const healthTime = new Intl.DateTimeFormat('ru', {...moscow, day:'numeric', month:'long', hour:'2-digit', minute:'2-digit'});
function healthStatusText(metric) {
  const status = healthStatus[metric];
  if (status === 'loading') return 'Загружаем из журнала…';
  if (status === 'unavailable') return 'Журнал временно недоступен';
  return 'Обновлено ' + healthTime.format(new Date(status));
}
function updateHealth(metrics) {
  for (const key of ['sleep', 'weight', 'run', 'food']) {
    const current = metrics?.[key];
    const valid = current?.status === 'ok' && Number.isFinite(Date.parse(current.updatedAt)) && Array.isArray(current.readings);
    healthStatus[key] = valid ? current.updatedAt : 'unavailable';
    source[key].splice(0, source[key].length, ...(valid ? current.readings : []));
    healthDays[key] = new Set(source[key].map(row => row.d));
  }
  renderHealth();
  renderPlots();
  const habits = activeHabits();
  renderPlanSummary(tasks.filter(t => entry.plan.includes(t[0])), habits);
  renderHabitList(habits);
  renderHabitStats();
}
function weightFeedback(current, previous) {
  if (!current) return '';
  if (!previous) return 'Следующая запись покажет, как изменился вес.';
  const delta = Math.round((current.v - previous.v) * 10) / 10;
  if (!delta) return 'Без изменений с прошлого взвешивания.';
  const difference = measurement(Math.abs(delta), 'кг');
  const direction = delta > 0 ? 'Выше' : 'Ниже';
  return direction + ' на ' + difference + ' с прошлого взвешивания. Общую динамику видно в «Прогрессе».';
}

function runFeedback(record) {
  if (record?.d.slice(0,10) === day) return 'Ура! Сегодня уже побегал.';
  const planned = todayEvents().find(event => /(?:^|[^а-яё])(?:бег|пробежк[а-яё]*|беговая)(?:$|[^а-яё])/i.test(event.title));
  if (planned) {
    const when = planned.start.length > 10 ? ' в ' + calendarTime.format(new Date(planned.start)) : '';
    if (Date.parse(planned.end) <= Date.now()) return 'Пробежка была в календаре. Если побегал, добавь запись в трекер.';
    return 'Сегодня пробежка' + when + '. Пусть кроссовки будут под рукой!';
  }
  if (!record) return 'Когда пробежишься, добавь первую запись в трекер.';
  const elapsed = Math.floor((Date.parse(day) - Date.parse(record.d.slice(0,10))) / 86400000);
  if (elapsed < 3) return elapsed === 1 ? 'Последняя пробежка была вчера.' : 'Последняя пробежка была позавчера.';
  const ago = new Intl.RelativeTimeFormat('ru').format(-elapsed, 'day');
  return 'Последняя пробежка была ' + ago + '. Если хочется вернуться, можно начать с короткого круга.';
}

function sparkline(rows, get) {
  const values = rows.slice(0,12).map(get).filter(Number.isFinite).reverse();
  if (values.length < 2) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = values.map((value, index) =>
    [index * 100 / (values.length - 1), max === min ? 14 : 23 - 18 * (value - min) / (max - min)].join(',')
  ).join(' ');
  return '<svg class="metric-trend" viewBox="0 0 100 25" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" points="' + points + '"/></svg>';
}

function sleepFeedback(rows) {
  const recent = rows.filter(row => {
    const elapsed = (Date.parse(day) - Date.parse(row.d.slice(0,10))) / 86400000;
    return elapsed >= 0 && elapsed < 7;
  });
  const short = recent.filter(row => row.v < 7).length;
  if (short >= 3 && short >= recent.length / 2) {
    return short + ' из ' + recent.length + ' записей за неделю — меньше 7 часов. Попробуй выделить больше времени на сон и вставать примерно в одно время.';
  }
  if (recent[0]?.v < 7) return 'Последняя запись — меньше 7 часов. Посмотрим на следующие ночи, чтобы понять, разовый ли это недосып.';
  if (recent.length) return 'Последняя запись — 7 часов или больше. Дальше полезно смотреть на сон за всю неделю.';
  return '';
}

function renderHealth() {
  const [sleep] = source.sleep;
  const [weight] = source.weight;
  const [run] = source.run;
  const [food] = source.food;
  const sleepDetails = sleep ? [
    sleep.bed != null && sleep.wake != null ? time(sleep.bed) + '–' + time(sleep.wake) : '',
    sleep.state,
  ] : [];
  const healthCards = [
    ['Сон', sleep, sleep && sleepDuration(sleep.v), sleepDetails, source.sleep,
      row => Math.floor(row.v) * 60 + Math.round(row.v % 1 * 100), sleepFeedback(source.sleep), 'sleep'],
    ['Вес', weight, weight && measurement(weight.v, 'кг'), [], source.weight, row => row.v,
      weightFeedback(weight, source.weight[1]), 'weight'],
    ['Бег', run, run && measurement(run.km, 'км'), run ? runDetails(run) : [],
      source.run, row => row.km, run ? runFeedback(run) : '', 'run'],
    ['Питание', food, food && new Intl.NumberFormat('ru').format(food.v) + ' за день', [],
      source.food, row => row.v, '', 'food'],
  ];
  $('latest').innerHTML = healthCards.map(([title, record, value, details, rows, measure, note, metric]) => {
    const done = healthDays[metric]?.has(day);
    const check = done ? '<span class="health-metric-done" role="img" aria-label="Записано сегодня" title="Записано сегодня"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8 3 3 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : '';
    return '<article>' + sparkline(rows, measure) + '<h3>' + title + ' <span aria-hidden="true" class="health-metric-open">↗</span>' + check + '</h3><b>' + esc(value || '—') + '</b>' +
    details.filter(Boolean).map(detail => '<span class="metric-detail">' + esc(detail) + '</span>').join('') +
    (record ? '<time datetime="' + esc(record.d) + '">' + date(record.d) + '</time>' : '') +
    (note ? '<p class="metric-note">' + esc(note) + '</p>' : '') +
    '<p class="metric-source">' + esc(healthStatusText(metric)) + '</p><button class="health-metric-link" type="button" data-open-health="' +
    metric + '" aria-label="Открыть дневник: ' + esc(title) + '"></button></article>';
  }).join('');
}
renderHealth();
function chartSummary(name, unit, values) {
  const count = values.length;
  const mean = values.reduce((sum,value) => sum + value, 0) / count;
  const format = (value, digits) => value.toLocaleString('ru', {maximumFractionDigits:digits});
  let result = format(mean, 2) + ' ' + unit;
  let evaluation;
  let label = 'Среднее за период';
  if (name === 'Сон') {
    const minutes = Math.round(mean * 60);
    result = Math.floor(minutes / 60) + ' ч ' + minutes % 60 + ' мин';
    evaluation = count === 1 ? 'Одна запись. Для оценки сна за период нужно больше данных.'
      : mean < 7 ? 'В среднем меньше 7 часов. Стоит посмотреть, повторяется ли это в следующем периоде.'
      : 'В среднем 7 часов или больше по имеющимся записям.';
  } else if (name === 'Вес') {
    const change = Math.round((values.at(-1) - values[0]) * 10) / 10;
    evaluation = count === 1 ? 'Один замер. Динамика пока не видна.'
      : !change ? 'Первый и последний замеры совпадают с точностью до 0,1 кг.'
      : 'Последний замер ' + (change > 0 ? 'выше' : 'ниже') + ' первого на ' + format(Math.abs(change), 1) + ' кг.';
  } else {
    label = 'Средняя дистанция за пробежку';
    const delta = Math.round((values.at(-1) - values[0]) * 100) / 100;
    evaluation = count === 1 ? 'Одна пробежка за период.'
      : Math.abs(delta) < .1 ? 'Первая и последняя пробежки примерно одинаковы по дистанции.'
      : 'Последняя пробежка ' + (delta > 0 ? 'длиннее' : 'короче') + ' первой на ' + format(Math.abs(delta), 2) + ' км.';
  }
  return '<div class="chart-stat"><small>' + label + '</small><strong>' + esc(result) +
    '</strong><p>' + esc(evaluation) + '</p></div>';
}

function renderPlots(){
const start = new Date(Date.parse(day) - (periodDays - 1) * 86400000).toISOString();
$('period-range').textContent = date(start) + ' — ' + date(day);

$('plots').innerHTML = series.map(([name, unit, rows, measure, format, metric]) => {
  const filtered = rows.filter(row => inPeriod(row.d));
  const ascending = [...filtered].reverse();
  const status = '<small class="metric-source">' + esc(healthStatusText(metric)) + '</small>';
  if (!ascending.length) return '<section><h2>' + name + ' · ' + unit + '</h2>' + status +
    (['loading', 'unavailable'].includes(healthStatus[metric]) ? '' : '<p>Нет записей за период.</p>') + '</section>';
  const values = ascending.map(row => name === 'Сон'
    ? Math.floor(measure(row)) + Math.round(measure(row) % 1 * 100) / 60 : measure(row));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const width = Math.max(240, 40 + (values.length - 1) * 42);
  const range = max - min || (name === 'Сон' ? 2 : 1);
  const rawStep = range / 2;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = ([1,2,2.5,5,10].find(factor => factor * magnitude >= rawStep)) * magnitude;
  const lower = Math.max(0, Math.floor((min === max ? min - step : min) / step) * step);
  const upper = Math.max(lower + 2 * step, Math.ceil(max / step) * step);
  const scaleY = value => 76 - (value - lower) * 60 / (upper - lower);
  const points = values.map((value, index) => [
    (values.length === 1 ? 50 : 100 * (20 + index * (width - 40) / (values.length - 1)) / width) + '%',
    scaleY(value),
  ]);
  const ticks = Array.from({length:Math.round((upper - lower) / step) + 1}, (_, index) => lower + index * step);
  const tickLabels = ticks.map(value => '<text x="32" y="' + (scaleY(value) + 3) +
    '" text-anchor="end">' + value.toLocaleString('ru', {maximumFractionDigits:2}) + '</text>').join('');
  const gridLines = ticks.map(value => '<line class="chart-gridline" x1="0" x2="100%" y1="' +
    scaleY(value) + '" y2="' + scaleY(value) + '"/>').join('');
  const trend = points.slice(1).map(([x,y], index) =>
    '<line x1="' + points[index][0] + '" y1="' + points[index][1] + '" x2="' + x + '" y2="' + y +
    '" stroke="var(--preset-chart-3)" stroke-width="2.5"/>'
  ).join('');
  const dots = points.map(([x,y], index) => {
    const row = ascending[index];
    const label=esc(date(row.d) + ' · ' + format(row));
    return '<g class="chart-point" data-chart-point="' + label + '" aria-label="' + label + '" role="button" tabindex="0" aria-pressed="false">' +
      '<circle class="chart-point-touch" cx="' + x + '" cy="' + y + '" r="19"/><circle class="chart-point-dot" cx="' + x + '" cy="' + y + '" r="3" fill="var(--preset-chart-4)"/></g><text x="' + x +
      '" y="99" text-anchor="middle">' + date(row.d).slice(0,5) + '</text>';
  }).join('');
  return '<section><h2>' + name + ' · ' + unit + '</h2>' + status + chartSummary(name, unit, values) +
    '<div class="chart-frame"><svg class="chart-axis" viewBox="0 0 36 108" aria-hidden="true">' +
    tickLabels + '</svg><div class="chart-scroll" tabindex="0"><svg style="width:max(100%,' +
    width + 'px)" role="group" aria-label="' + name +
    ' по последним записям. Шкала от ' + lower.toLocaleString('ru') + ' до ' + upper.toLocaleString('ru') + ' ' + unit +
    '">' + gridLines + trend + dots +
    '</svg></div><output class="chart-point-result" aria-live="polite" hidden></output></div><details><summary>Записи · ' + filtered.length + '</summary>' + filtered.map(row =>
      name === 'Бег'
        ? '<div class="run-record"><time datetime="' + esc(row.d) + '">' + date(row.d) + '</time><strong>' +
          esc(measurement(row.km, 'км')) + '</strong><span>' + (row.seconds == null ? '—' : esc(runMinutes(row.seconds) + ' мин')) + '</span></div>'
        : '<div class="line">' + date(row.d) + '<b>' + esc(format(row)) + '</b></div>'
    ).join('') + '</details></section>';
}).join('');

}
renderPlots();
const routes = ['home','picker','habits','mood-settings','progress'];
function navigate(id) {
  if (!routes.includes(id)) return;
  routes.forEach(route => { $(route).hidden = route !== id; });
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.setAttribute('aria-current', anchor.getAttribute('href') === '#' + (id === 'progress' ? 'progress' : 'home') ? 'true' : 'false');
  });
  pinControls(0);
  channel.postMessage({type:'scroll-to-top'});
}
function revealDashboardPoint(point){
  const chart=point.closest('.chart-frame'),out=chart?.querySelector('.chart-point-result');
  if(!out)return;
  chart.querySelector('[data-chart-point][aria-pressed=true]')?.setAttribute('aria-pressed','false');
  point.setAttribute('aria-pressed','true');
  out.textContent=point.dataset.chartPoint;
  out.hidden=false;
}
$('plots').addEventListener('keydown', event=>{
  const point=event.target.closest('[data-chart-point]');
  if(point&&(event.key==='Enter'||event.key===' ')){event.preventDefault();revealDashboardPoint(point);}
});
document.addEventListener('click', event => {
  const point=event.target.closest('[data-chart-point]');
  if(point){revealDashboardPoint(point);return;}
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  navigate(link.getAttribute('href').slice(1));
});
$('dashboard-save-retry').addEventListener('click', () => channel.postMessage({type:'retry'}));
let dashboardRevealFrame = 0;
function queueRevealDashboardField() {
  cancelAnimationFrame(dashboardRevealFrame);
  dashboardRevealFrame = requestAnimationFrame(() => {
    const field = document.activeElement;
    const body = field?.closest('#task-editor[open] .editor-body');
    if (!body || !field.matches('input,textarea,select')) return;
    const item = field.getBoundingClientRect(), box = body.getBoundingClientRect();
    if (item.height > box.height - 16) body.scrollTop += item.top - box.top - 8;
    else if (item.bottom > box.bottom - 8) body.scrollTop += item.bottom - box.bottom + 8;
    else if (item.top < box.top + 8) body.scrollTop += item.top - box.top - 8;
  });
}
document.addEventListener('focusin', queueRevealDashboardField);
function pinControls(offset) {
  const tabs = $('dashboard-nav');
  const period = document.querySelector('#progress > .task-filters');
  const toolbar = document.querySelector('#picker .picker-toolbar');
  for (const [control, inset] of [[tabs,0],[period,58],[toolbar,50]]) {
    if (!control.offsetHeight) continue;
    control.style.setProperty('--dashboard-pin', Math.max(0, offset + inset - control.offsetTop) + 'px');
  }
}
channel.onmessage = ({data,ports}) => {
  if (data.type === 'mount-deeds') { mountDeeds(data,ports[0]); return; }
  if (data.type === 'deeds-height') { sizeDeeds(data.height); return; }
  if (data.type === 'deeds-access') {
    deedsAccess=data.status;
    if(deedsAccess!=='enabled') {
      deedsCalendar=null;deedsFrame?.remove();deedsFrame=null;
      $('deeds-slot').hidden=true;$('deeds-legacy').hidden=true;
      document.querySelector('.day-summary').hidden=false;
      document.querySelector('.day-plan').hidden=false;
    }
    renderEvents();return;
  }
  if (data.type === 'viewport') {
    document.documentElement.toggleAttribute('data-desktop-browser',data.desktop===true);
    viewport=data; syncDeeds();
    document.documentElement.style.setProperty('--dashboard-scroll', data.offset + 'px');
    document.documentElement.style.setProperty('--dashboard-viewport', data.height + 'px');
    pinControls(data.pinOffset ?? data.offset);
    queueRevealDashboardField();
    if (dialog.open) notifySize();
    return;
  }
  if (data.type === 'theme') { syncAppearance(data.appearance); return; }
  if (data.type === 'health') { updateHealth(data.metrics); return; }
  if (data.type === 'calendar') {
    calendarResult = Array.isArray(data.result?.events) ? data.result : null;
    renderEvents();
    renderHealth();
    return;
  }
  if (data.type !== 'save-status') return;
  const notice = $('dashboard-save-status');
  $('dashboard-save-message').textContent = data.message;
  $('dashboard-save-retry').hidden = !data.retry;
  notice.hidden = !data.message;
};
render();
navigate('home');
});
<\/script></html>
`,g=u(),_=i(h),v=`Не удалось сохранить. Нажми «Повторить» или продолжи редактирование.`,y=`Дашборд изменился в другом окне. Обнови страницу, чтобы загрузить актуальные данные.`;function b({userId:i,name:c,appearance:u}){let h=(0,m.useRef)(null),[b,x]=(0,m.useState)(),[S,C]=(0,m.useState)(0),[w,T]=(0,m.useState)(0),[E,D]=(0,m.useState)(!1),[O,k]=(0,m.useState)(!1),[A,j]=(0,m.useState)(),M=(0,m.useMemo)(()=>A&&{mount:(e,t,n)=>A.postMessage({type:`mount-deeds`,html:e,init:t},[n]),overlay:k,height:e=>A.postMessage({type:`deeds-height`,height:e}),access:e=>A.postMessage({type:`deeds-access`,status:e})},[A]),N=(0,m.useRef)(null),P=(0,m.useRef)(null),F=(0,m.useRef)(null),I=(0,m.useRef)(!1),L=(0,m.useRef)(0),R=(0,m.useRef)(!1);(0,m.useEffect)(()=>{let e=!0;return t.from(`private_dashboards`).select(`snapshot,state,revision`).eq(`owner_id`,i).maybeSingle().then(({data:t,error:n})=>{e&&x(n?`error`:t??`denied`)}),()=>{e=!1}},[S,i]),(0,m.useEffect)(()=>()=>{N.current?.close(),N.current=null},[]),(0,m.useEffect)(()=>{let e=h.current?.closest(`.sh-main`);if(e&&(E||O))return e.setAttribute(`data-frame-overlay`,`true`),()=>e.removeAttribute(`data-frame-overlay`)},[E,O]);function z(){let t=h.current,n=t?.closest(`.sh-main`);if(!t||!n)return;let r=n.getBoundingClientRect(),i=t.getBoundingClientRect(),o=e(),s=Math.max(r.top,i.top,o.top),c=Math.min(r.bottom,o.bottom);N.current?.postMessage({type:`viewport`,offset:Math.max(0,s-i.top),pinOffset:Math.max(0,r.top-i.top),height:Math.max(0,c-s),keyboard:o.keyboard,desktop:a()})}(0,m.useEffect)(()=>{if(h.current?.closest(`.sh-main`))return n(z)},[b]),(0,m.useEffect)(()=>{N.current?.postMessage({type:`theme`,appearance:u})},[u]);async function B(){if(!(I.current||R.current||!F.current)){for(I.current=!0;F.current&&!R.current;){let e=F.current;F.current=null;let{data:n,error:r}=await t.from(`private_dashboards`).update({state:e}).eq(`owner_id`,i).eq(`revision`,L.current).select(`revision`).maybeSingle();if(r||!n){F.current??(F.current=e),R.current=!r,N.current?.postMessage({type:`save-status`,message:R.current?y:v,retry:!R.current});break}L.current=n.revision,N.current?.postMessage({type:`save-status`,message:``})}I.current=!1}}(0,m.useEffect)(()=>{let e=()=>{document.hidden||P.current?.()};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`focus`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`focus`,e),window.removeEventListener(`pageshow`,e)}},[]);function V(e){let n=h.current?.contentWindow;if(!n)return;N.current?.close();let r=new MessageChannel;N.current=r.port1,L.current=e.revision;let o=!1;async function s(){if(!(o||N.current!==r.port1)){o=!0;try{let e=await p(i);N.current===r.port1&&r.port1.postMessage({type:`health`,metrics:e})}catch{N.current===r.port1&&r.port1.postMessage({type:`health`,metrics:null})}finally{o=!1}}}P.current=()=>void s();let d=!1;async function m(){if(!d){d=!0;try{let{data:e,error:n}=await t.functions.invoke(`dashboard-calendar`);N.current===r.port1&&r.port1.postMessage({type:`calendar`,result:n?null:e})}catch{N.current===r.port1&&r.port1.postMessage({type:`calendar`,result:null})}finally{d=!1}}}let g=`shatrovy.dashboard.block-order.`+i,_=[`calendar`,`habits`,`mood`,`shooting`,`health`],v=e=>Array.isArray(e)&&e.length===_.length&&new Set(e).size===_.length&&e.every(e=>_.includes(e)),y=null;try{y=JSON.parse(localStorage.getItem(g)??`null`)}catch{}r.port1.onmessage=({data:e})=>{if(e?.type===`block-order`){if(v(e.order))try{localStorage.setItem(g,JSON.stringify(e.order))}catch{}}else if(e?.type===`block-scroll`)Number.isFinite(e.dy)&&h.current?.closest(`.sh-main`)?.scrollBy(0,Math.min(20,Math.max(-20,e.dy)));else if(e?.type===`open-health-preview`)window.location.hash=l(`/s/health`+(f(e.kind)?`/`+e.kind:``));else if(e?.type===`open-profile`)window.location.hash=l(`/profile`);else if(e?.type===`refresh-health`)s();else if(e?.type===`refresh-calendar`)m();else if(e?.type===`overlay`)D(e.open===!0);else if(e?.type===`resize`)Number.isFinite(e.height)&&e.height>0&&T(Math.ceil(e.height));else if(e?.type===`scroll-to-top`)h.current?.closest(`.sh-main`)?.scrollTo(0,0),z();else{if(e?.type===`save`&&e.state&&typeof e.state==`object`&&!Array.isArray(e.state))F.current=e.state;else if(e?.type!==`retry`)return;B()}};let b={...e.snapshot,sleep:[],weight:[],run:[],food:[],events:[]};n.postMessage({type:`dashboard:init`,snapshot:b,state:e.state,name:c,appearance:u,desktop:a(),blockOrder:v(y)?y:null},`*`,[r.port2]),D(!1),k(!1),j(r.port1),z(),m(),s()}return b?b===`denied`?(0,g.jsx)(o,{}):b===`error`?(0,g.jsx)(r,{message:`Не удалось загрузить личный дашборд.`,onRetry:()=>{x(void 0),C(e=>e+1)}}):(0,g.jsxs)(`div`,{className:`sh-dashboard-page`,children:[(0,g.jsxs)(`header`,{className:`sh-dashboard-header`,children:[(0,g.jsx)(`a`,{className:`sh-dashboard-back`,href:l(`/`),children:`← Разделы`}),(0,g.jsx)(`h1`,{className:`sh-page-title`,children:`Мой дашборд`})]}),M&&(0,g.jsx)(d,{userId:i,appearance:u,mode:`dashboard`,embedded:M}),(0,g.jsx)(`iframe`,{ref:h,title:`Мой дашборд`,sandbox:`allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox`,srcDoc:_,onLoad:()=>V(b),height:w,className:`sh-dashboard-frame`})]}):(0,g.jsx)(s,{layout:`dashboard`})}export{b as DashboardPage};