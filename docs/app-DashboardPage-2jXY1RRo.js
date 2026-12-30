import{A as e,C as t,D as n,O as r,S as i,T as a,b as o,c as s,l as c,s as l,w as u,x as d}from"./app-core-B5VkzHlg.js";import{Pilot as f}from"./app-Pilot-DS29OVUz.js";import{i as p,t as m}from"./app-journal-CBDbdxxS.js";var h=n(),g=`<!doctype html><html lang="ru"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline';"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Сегодня · Шатровы</title><style>
*{box-sizing:border-box}body{margin:0;background:#e9e9e3;color:#252923;font:16px -apple-system,BlinkMacSystemFont,Arial,sans-serif}main{max-width:740px;margin:auto;padding:24px 18px 48px;background:#f6f5f1;min-height:100vh}header,nav,.line,.controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,.line{justify-content:space-between}small,.muted{color:#62675e}h1{font-size:clamp(38px,7vw,54px);letter-spacing:-.06em;margin:24px 0 12px}h2{font-size:21px;letter-spacing:-.035em;margin:0 0 12px}h3{font-size:16px}nav{position:sticky;top:0;background:#343633;padding:4px;border-radius:16px;z-index:2;margin:16px 0}nav a{flex:1;text-align:center;padding:9px;color:white;text-decoration:none;border-radius:12px}nav a[aria-current=true]{background:white;color:#242823;font-weight:650}section,details.group{background:white;border-radius:26px;padding:18px;margin:12px 0;border:1px solid #e3e5db}.dark{background:#242823;color:white}.dark h2,.dark small{color:#d8fd83}button,select,input{font:inherit}button,select{border:1px solid #c7cbbc;background:#fff;color:#242823;border-radius:12px;padding:7px 10px}button{cursor:pointer}button[aria-pressed=true]{background:#d8fd83}.task{padding:10px 0;border-top:1px solid #aeb49e55}.task strong{display:block;margin-bottom:8px}.controls{gap:6px}.controls>*{font-size:14px}.line{padding:8px 0}.health{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px}.health article{background:#f1f3eb;border-radius:16px;padding:12px}.health b,.health small{display:block;margin-top:5px}.switch{display:block;padding:9px 0}.switch input{width:18px;height:18px;vertical-align:middle;accent-color:#537833}.moods{display:flex;flex-wrap:wrap;gap:6px}svg{display:block;width:100%;height:90px}summary{cursor:pointer;font-weight:700}footer{margin-top:16px;font-size:13px;color:#62675e}[hidden]{display:none!important}
[hidden] { display: none !important; }
#sections .health { grid-template-columns: repeat(2, minmax(0, 1fr)); }
#sections a { display: block; min-height: 44px; align-content: center; }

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

.habit-task { display:flex; align-items:center; min-height:48px; }
.habit-task.is-done .habit-title { text-decoration:line-through; color:var(--muted); }
.habit-source { margin-left:auto; padding-left:6px; color:var(--muted); font-size:.75rem; white-space:nowrap; }
.health-metric-link { position:absolute; inset:0; border:0; border-radius:inherit; background:transparent; color:inherit; padding:0; }
.health-metric-link:focus-visible { outline:2px solid var(--preset-ring); outline-offset:-2px; }


.period-range { color:var(--muted); font-size:13px; margin:8px 0 14px; }
.plan-heading { flex-wrap:wrap; }
.plan-tools { display:flex; align-items:center; gap:7px; margin-inline-start:auto; }

.habit-heading a, .habits-back { display:inline-flex; align-items:center; min-height:44px; color:var(--green); font-size:14px; }
.habit-form { display:flex; align-items:flex-end; flex-wrap:wrap; gap:8px; }
.habit-form label { display:grid; gap:5px; flex:1 1 155px; min-width:0; }
.habit-form input { width:100%; min-height:44px; padding:8px 10px; border:1px solid var(--edge); border-radius:10px; }
.habit-form button { min-height:44px; }
.habit-editor-row { padding:12px 0; border-top:1px solid var(--edge); }
#habit-editor { margin-top:14px; }
.plan-task .status-select { min-height:34px; max-width:100%; padding:4px 8px; background:#e9eee6; border-color:#dbe5d8; color:var(--green); border-radius:8px; font-size:13px; }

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

#picker .picker-toolbar { position:sticky; top:50px; z-index:3; display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; background:var(--paper); }
.picker-toolbar button { min-height:44px; background:var(--green); color:#fff; }
.day-plan { background:var(--surface); padding:14px; border:1px solid var(--edge); }
.day-plan .plan-task, .habits-card .habit-task { background:var(--paper); }
.plan-task .plan-open { background:transparent; }
.event-heading { flex-wrap:nowrap; align-items:baseline; }
.event-heading b { flex:none; }
.event-heading a { flex:1; min-width:0; text-decoration:none; }
.event-heading a:focus-visible, .event-heading a:hover { text-decoration:underline; }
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
body { background:var(--paper); color:var(--ink); font-family:system-ui,sans-serif; }
main { background:var(--preset-background); }
h1, h2, h3 { font-family:inherit; }
section, .day-plan { background:var(--surface); color:var(--preset-card-foreground); border:1px solid var(--edge); border-radius:var(--card-radius); padding:20px; box-shadow:0 1px 2px color-mix(in oklch,var(--ink) 5%,transparent); }
section h2 { font-size:clamp(18px,4.7vw,21px); font-weight:650; letter-spacing:-.03em; }
.day-summary, .day-summary .progress-ring b { background:var(--preset-primary); color:var(--preset-primary-foreground); }
.day-summary { border-color:transparent; }
.day-summary p { color:inherit; }
.day-summary h2 { font-size:26px; }
.progress-ring { background:conic-gradient(var(--preset-chart-2) var(--done,0%),color-mix(in oklch,var(--preset-primary-foreground) 25%,var(--preset-primary)) 0); }
#picker .plan-task, .task-filters, .habit-grid button { background:var(--preset-secondary); }
.board-card button, .board-card select, .habits-back { color:var(--ink); }
.task-filters input:checked + span { background:var(--surface); color:var(--ink); box-shadow:0 1px 3px color-mix(in oklch,var(--ink) 12%,transparent); }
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
#progress > .task-filters, #picker .picker-toolbar {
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
#plots .metric-source { margin-bottom:12px; }
#deeds-slot iframe { width:100%; display:block; border:0; }
#dashboard-blocks { display:flow-root; }
#dashboard-blocks h2 { touch-action:none; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; }
.dashboard-order-handle:is(:hover,:focus-visible) { opacity:1; background:var(--preset-secondary); }
#dashboard-blocks .block-grabbed { outline:2px solid #ff9900; opacity:.82; }
#dashboard-blocks .block-drop-before { box-shadow:0 -4px 0 #ff9900; }
#dashboard-blocks .block-drop-after { box-shadow:0 4px 0 #ff9900; }
.dashboard-order-status { position:absolute; top:0; margin:0; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }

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
/* ===== Облик LU: подпись раздела над белой карточкой, без рамок и теней ===== */
:root[data-appearance] {
  --preset-secondary:var(--ui-field); --preset-accent:var(--ui-soft); --preset-ring:var(--ui-ring);
  --preset-radius:12px; --card-radius:18px;
}
body { font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",sans-serif; font-size:17px; line-height:1.3; }
main { max-width:720px; padding:0 16px 16px; }
h1 { font-size:34px; line-height:1.15; font-weight:600; letter-spacing:-.01em; margin:0; overflow-wrap:anywhere; }
section h2 { font-size:17px; font-weight:600; letter-spacing:0; }
.lu-icon { flex:none; display:block; width:var(--size); height:var(--size); margin:0; }
.lu-card { background:var(--ui-card); border-radius:18px; overflow:hidden; }
.lu-label { display:flex; align-items:center; gap:8px; min-height:20px; margin:0 4px 8px; }
.lu-label h2, #home .lu-label h2 { margin:0 auto 0 0; font-size:13px; line-height:18px; font-weight:600; letter-spacing:.6px; text-transform:uppercase; color:var(--ui-muted); }
.lu-label :is(a,button), .lu-row, .lu-icon-button, .habits-back { text-decoration:none; }
.lu-label :is(a,button) { display:flex; align-items:center; gap:4px; min-height:44px; margin:-13px 0; padding:0; border:0; background:none; color:var(--ui-text); font-size:13px; font-weight:600; }
.lu-icon-button { display:grid; place-items:center; flex:none; width:44px; height:44px; margin:0; padding:0; border:0; border-radius:50%; background:none; color:var(--ui-text); cursor:pointer; }
.lu-icon-button:disabled { opacity:.3; cursor:default; }
.lu-row { display:flex; align-items:center; justify-content:space-between; gap:8px; width:100%; min-height:48px; padding:0 16px; border:0; border-radius:0; background:none; color:var(--ui-text); font:inherit; text-align:left; cursor:pointer; }
.lu-row + .lu-row, .event + .event, .habit-task + .habit-task { border-top:1px solid var(--ui-line); }
.lu-row > .lu-icon { color:var(--ui-muted); }
.lu-empty { margin:0; padding:14px 16px; color:var(--ui-muted); font-size:15px; }
.lu-foot { margin:8px 4px 28px; color:var(--ui-muted); font-size:13px; }
#block-settings .lu-row { padding-right:4px; cursor:default; }
#block-settings label { display:flex; align-items:center; gap:12px; flex:1; min-height:48px; cursor:pointer; }
#block-settings input { width:22px; height:22px; margin:0; accent-color:var(--ui-ok); }
:is(#customize,#habits,#mood-settings,#progress) h1 { margin:4px 0 20px; }
.habits-back { font-size:17px; color:var(--ui-text); }

.day-heading { margin:0 0 28px; }
.day-bar { display:flex; align-items:center; margin-right:-10px; }
.day-profile { flex:none; width:44px; height:44px; margin-right:10px; padding:0; border:0; border-radius:50%; background:var(--ui-soft); color:var(--ui-text); font-size:16px; font-weight:600; cursor:pointer; }
.today-clock { flex:1; min-width:0; margin:0; color:var(--ui-muted); font-size:15px; }
.day-heading h1 { margin-top:12px; }
.day-quote { margin:6px 0 0; color:var(--ui-muted); font-size:15px; }

#home > *, #dashboard-blocks { min-width:0; }
#dashboard-plan-column, #dashboard-blocks { display:flex; flex-direction:column; gap:28px; }
#dashboard-blocks { margin-top:28px; }
#dashboard-blocks > section, #dashboard-blocks > section:first-child { margin:0; padding:0; border:0; border-radius:18px; background:none; box-shadow:none; }
#dashboard-blocks .block-grabbed { outline:2px solid var(--ui-accent); outline-offset:6px; }
#dashboard-blocks .block-drop-before { box-shadow:0 -4px 0 var(--ui-accent); }
#dashboard-blocks .block-drop-after { box-shadow:0 4px 0 var(--ui-accent); }

.week-dots { display:flex; flex:none; gap:3px; }
.week-dots i { width:6px; height:6px; border-radius:50%; background:var(--ui-line); }
.week-dots i.on { background:var(--ui-ok); }
#latest { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin:0; }
#latest article { position:relative; display:block; min-width:0; min-height:108px; padding:16px; border:0; border-radius:18px; background:var(--ui-card); }
.tile-head { display:flex; align-items:center; gap:6px; }
.tile-head h3 { flex:1; min-width:0; margin:0; font-size:13px; line-height:18px; font-weight:600; letter-spacing:0; }
[data-metric=sleep] h3 { color:#5E6E7E; } [data-metric=weight] h3 { color:#8A6A4E; } [data-metric=run] h3 { color:var(--ui-good); } [data-metric=food] h3 { color:var(--ui-warn); }
[data-theme=dark] [data-metric=sleep] h3 { color:#A9B7C6; } [data-theme=dark] [data-metric=weight] h3 { color:#D2B594; }
.tile-mark { display:grid; place-items:center; flex:none; width:22px; height:22px; border-radius:50%; background:var(--ui-soft); }
.tile-mark.on { background:var(--ui-ok); color:var(--ui-on); }
#latest article b { display:block; margin:6px 0 4px; font-size:22px; line-height:1.2; font-weight:600; text-align:left; font-variant-numeric:tabular-nums; }
#latest article b.is-empty { color:var(--ui-muted); }
#latest article p { margin:0; color:var(--ui-muted); font-size:13px; overflow-wrap:anywhere; }
.health-metric-link { cursor:pointer; }
@media (max-width:359px) { #latest .week-dots { display:none; } }

#plan-habits { padding:0; }
#plan-habits .habit-task { gap:4px; min-height:46px; margin:0; padding:0 16px 0 4px; border-radius:0; background:none; cursor:pointer; }
.habit-title { flex:1; min-width:0; overflow-wrap:anywhere; }
.habit-task.is-done .habit-title { color:var(--ui-muted); text-decoration:none; }
.habit-source { display:block; margin:0; padding:0; font-size:13px; white-space:normal; }
.plan-task .task-check input { width:24px; height:24px; border:1.8px solid var(--ui-ring); background:none; }
.plan-task .task-check input:checked { background:var(--ui-ok); border-color:var(--ui-ok); }
.plan-task .task-check input:checked::after { color:var(--ui-on); font-size:14px; font-weight:700; }

.state-toggle { display:block; width:100%; padding:0; border:0; border-radius:0; background:none; color:inherit; font:inherit; cursor:pointer; }
.state-values { display:grid; grid-template-columns:repeat(auto-fit,minmax(84px,1fr)); gap:12px 8px; padding:14px 8px 12px; text-align:center; }
.state-values b { display:block; font-size:20px; font-weight:600; font-variant-numeric:tabular-nums; }
.state-values small { font-size:13px; color:var(--ui-muted); overflow-wrap:anywhere; }
.state-tags { display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:46px; padding:6px 16px; border-top:1px solid var(--ui-line); color:var(--ui-muted); font-size:15px; text-align:left; }
.state-values[hidden] + .state-tags { border:0; }
.state-toggle .lu-icon { transition:transform 150ms ease; } .state-toggle[aria-expanded=true] .lu-icon { transform:rotate(90deg); }
#state-editor { padding:4px 16px 16px; border-top:1px solid var(--ui-line); }
#state-editor h3 { margin:14px 0 8px; font-size:15px; font-weight:600; }
.state-slider { display:grid; grid-template-columns:minmax(0,1fr) auto 32px; align-items:center; min-height:76px; }
.state-slider :is(label,output) { font-size:15px; } .state-slider output { font-weight:600; font-variant-numeric:tabular-nums; }
.state-slider .lu-icon-button { grid-area:1/3; width:32px; color:var(--ui-muted); }
.state-slider input { grid-column:1/-1; width:100%; height:32px; margin:0; accent-color:var(--ui-accent); cursor:pointer; }
.state-slider.is-unset input { opacity:.45; }
.moods { display:flex; flex-wrap:wrap; gap:8px; }
.moods button { min-height:36px; padding:0 12px; border:0; border-radius:18px; background:var(--ui-field); font-size:15px; }
.moods button[aria-pressed=true] { background:var(--ui-accent); color:var(--ui-on); }

#calendar-label { margin-right:auto; color:var(--ui-muted); font-size:13px; line-height:18px; font-weight:600; letter-spacing:.6px; text-transform:uppercase; }
#calendar-label::before { content:"· "; }
#home .lu-label:has(#calendar-label) h2 { margin-right:-4px; }
.calendar-dots { margin:0; }
.calendar-dots span { background:var(--ui-ring); } .calendar-dots span.active { background:var(--ui-text); }
.event { display:flex; align-items:center; gap:10px; min-height:60px; margin:0; padding:8px 8px 8px 16px; border-radius:0; background:none; }
.event-time { flex:none; width:46px; color:var(--ui-muted); font-size:13px; font-variant-numeric:tabular-nums; }
.event-time b { display:block; font-weight:400; }
.event-bar { flex:none; align-self:stretch; width:3px; border-radius:2px; background:var(--ui-accent); }
.event-body { flex:1; min-width:0; }
.event-heading { padding:0; font-weight:400; overflow-wrap:anywhere; }
.event-heading a { color:inherit; text-decoration:none; }
.event-detail, .event-note { margin:2px 0 0; color:var(--ui-muted); font-size:13px; }
.event-description-toggle { margin:-6px 0 -8px; }
.event-add { display:grid; place-items:center; flex:none; width:44px; height:44px; padding:0; border:0; border-radius:50%; background:none; color:var(--ui-text); cursor:pointer; }
.event-add span { display:grid; place-items:center; width:24px; height:24px; border:1.8px solid currentColor; border-radius:50%; }
.event-add.is-planned span { border-color:var(--ui-soft); background:var(--ui-soft); }
.event-add.is-done span { border-color:var(--ui-ok); background:var(--ui-ok); color:var(--ui-on); }

:root[data-appearance] :is(.day-summary,.day-plan), :is(#progress,#habits,#mood-settings) section { margin:0 0 12px; padding:16px; border:0; border-radius:18px; background:var(--ui-card); box-shadow:none; }
:is(#progress,#habits,#mood-settings) section h2 { margin:0 0 12px; }
.task-filters { background:var(--ui-soft); }
.metric-note { font-size:13px; line-height:1.4; }
.board-card, .plan-empty { border:0; border-radius:18px; }

:root[data-desktop-browser] .day-profile { display:none; }
:root[data-desktop-browser] main { max-width:1100px; padding:0 32px 24px; }
:root[data-desktop-browser] main:not(:has(> #home:not([hidden]))) { max-width:820px; }
:root[data-desktop-browser] main:has(> #progress:not([hidden])) { max-width:1100px; }
:root[data-desktop-browser] .day-heading h1 { margin-top:0; }
:root[data-desktop-browser] #task-editor { left:auto; right:12px; transform:none; width:min(410px, calc(100% - 24px)); }
@media (min-width:700px) {
  :root[data-desktop-browser] #home:not([hidden]) { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:28px; align-items:start; }
  :root[data-desktop-browser] #home > .day-heading { grid-column:1/-1; margin:0; }
  :root[data-desktop-browser] #dashboard-blocks { margin:0; }
  :root[data-desktop-browser] #plots { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; align-items:start; }
  :root[data-desktop-browser] #plots > section { min-width:0; margin:0; }
}
</style>
<main><div id="home"><div class="day-heading">
  <div class="day-bar"><button type="button" class="day-profile" id="day-profile" aria-label="Меню"></button>
    <p class="today-clock"><time id="today-clock"></time></p>
    <a class="lu-icon-button" href="#customize" aria-label="Настроить день" title="Настроить день"><svg class="lu-icon" style="--size:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h10M17 6h4M15 4v4M3 12h3M10 12h11M8 10v4M3 18h9M16 18h5M14 16v4"/></svg></a>
    <button type="button" class="lu-icon-button" id="open-deeds" aria-label="Дела" title="Дела" hidden><svg class="lu-icon" style="--size:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 4v16M15 4v16"/></svg></button>
    <a class="lu-icon-button" href="#progress" aria-label="Статистика" title="Статистика"><svg class="lu-icon" style="--size:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20v-6h4v6zM10 20v-10h4v10zM17 20V4h4v16z"/></svg></a></div>
  <h1 id="dashboard-greeting">Привет!</h1><p class="day-quote" id="day-quote"></p>
</div>
<div id="dashboard-plan-column"><div id="deeds-slot" hidden></div>
<section class="day-summary" aria-labelledby="summary-title">
  <div><h2 id="summary-title">План на день</h2><p id="plan-summary" aria-live="polite"></p><p id="plan-success" class="plan-celebration" hidden>✓ Всё сделано!</p></div>
  <div class="progress-ring" id="plan-ring" aria-hidden="true"><b id="plan-percent"></b></div>
</section>
<section class="day-plan" aria-labelledby="day-plan-title">
  <div class="plan-heading"><h2 id="day-plan-title">Дела на сегодня <span id="plan-count"></span></h2><div class="plan-tools"><button class="add-task" type="button" data-choose aria-label="Выбрать дело на сегодня"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></div>
  <div id="plan"></div></section></div>
<div id="dashboard-blocks"><section aria-labelledby="habits-card-title" data-dashboard-block="habits">
  <div class="lu-label"><h2 id="habits-card-title">Привычки</h2><a href="#progress">Неделя <svg class="lu-icon" style="--size:12px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a></div>
  <div class="lu-card" id="plan-habits"></div>
</section>
<section aria-labelledby="mood-title" data-dashboard-block="mood"><div class="lu-label"><h2 id="mood-title">Состояние</h2></div>
  <div class="lu-card"><button type="button" id="state-toggle" class="state-toggle" aria-expanded="false" aria-controls="state-editor">
    <span class="state-values" id="state-values"></span><span class="state-tags"><span id="state-tags">Теги дня</span><svg class="lu-icon" style="--size:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></span></button>
    <div id="state-editor" hidden><div id="state-sliders"></div><h3>Теги дня</h3><div class="moods" id="moods"></div></div></div></section>
<section id="calendar-card" data-dashboard-block="calendar" tabindex="0" aria-label="Календарь. Свайп или стрелки влево и вправо">
  <div class="lu-label"><h2>Календарь</h2><small id="calendar-label"></small><div class="calendar-dots" aria-hidden="true"><span id="calendar-dot-today"></span><span id="calendar-dot-tomorrow"></span></div></div>
  <div class="lu-card" id="events" aria-live="polite"></div>
</section><section id="shooting-section" data-dashboard-block="shooting" hidden><div class="lu-label"><h2>Съёмки</h2></div><div class="lu-card" id="shootings"></div></section><section data-dashboard-block="health"><div class="lu-label"><h2>Здоровье сегодня</h2><button type="button" id="open-health-preview" aria-label="Открыть дневники здоровья">Журнал <svg class="lu-icon" style="--size:12px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button></div>
  <div id="latest"></div></section></div>
<p id="dashboard-order-status" class="dashboard-order-status" role="status"></p></div>
<div id="customize" hidden>
  <a class="habits-back" href="#home">‹ Мой день</a><h1>Настроить день</h1>
  <div class="lu-label"><h2>Блоки под делами</h2></div><div class="lu-card" id="block-settings"></div>
  <p class="lu-foot">Блок можно и перетащить на «Моём дне»: зажми его название.</p>
  <div class="lu-label"><h2>Содержимое</h2></div><div class="lu-card">
    <a class="lu-row" href="#habits">Привычки <svg class="lu-icon" style="--size:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a><a class="lu-row" href="#mood-settings">Теги дня <svg class="lu-icon" style="--size:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a>
    <button type="button" class="lu-row" id="deeds-fields" hidden>Поля карточек дел <svg class="lu-icon" style="--size:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button><a id="deeds-legacy" class="lu-row" href="#picker" hidden>Старый список задач <svg class="lu-icon" style="--size:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a></div>
</div>
<div id="picker" hidden>
  <div class="picker-toolbar"><a class="habits-back" href="#home">‹ Мой день</a></div><div class="picker-heading"><h1>Задачи</h1><button class="add-task" type="button" data-new-task aria-label="Новая задача"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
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
  <a class="habits-back" href="#home">‹ Мой день</a>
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
  <a class="habits-back" href="#home">‹ Мой день</a><h1>Настроения</h1>
  <section><form id="new-mood" class="habit-form"><label>Эмодзи и название<input name="title" required maxlength="45" placeholder="Например, ✨ Вдохновение"></label><button type="submit">Добавить</button></form>
  <div id="mood-editor"></div></section>
</div>
<div id="progress" hidden><a class="habits-back" href="#home">‹ Мой день</a><h1>Статистика</h1>
<div class="task-filters" role="group" aria-label="Период статистики">
  <label><input type="radio" name="progress-period" value="7" checked><span>Неделя</span></label>
  <label><input type="radio" name="progress-period" value="30"><span>Месяц</span></label>
  <label><input type="radio" name="progress-period" value="365"><span>Год</span></label>
</div>
<p class="period-range" id="period-range"></p>
<section><h2>Привычки</h2><p class="habit-legend"><span>■ Отмечено</span><span>□ Нет отметки</span></p><div id="habit-stats"></div></section>
<section><h2>Настроение</h2><div id="counts"></div></section><div id="plots"></div></div><div id="dashboard-save-status" hidden><span id="dashboard-save-message" role="status"></span> <button type="button" id="dashboard-save-retry" hidden>Повторить</button></div></main>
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
  addEventListener('message',e=>{
    if(!deedsFrame||e.source!==deedsFrame.contentWindow||e.data?.type!=='deeds:calendar-state'||!Array.isArray(e.data.tasks))return;
    const next=new Map(e.data.tasks.map(t=>[t.eventId,t]));
    if(deedsCalendar&&deedsCalendar.size===next.size&&[...next].every(([id,t])=>{
      const old=deedsCalendar.get(id);return old?.planned===t.planned&&old?.done===t.done&&old?.inactive===t.inactive;
    }))return;
    deedsCalendar=next;
    renderEvents();
  });
  const blocks=initDashboardBlockOrder();

  function initDashboardBlockOrder() {
    const group=document.getElementById('dashboard-blocks'), fallback=['calendar','health','habits','mood','shooting'];
    const names={calendar:'Календарь',habits:'Привычки',mood:'Состояние',shooting:'Съёмки',health:'Здоровье'};
    const map=new Map([...group.children].map(el=>[el.dataset.dashboardBlock,el]));
    const pref=event.data.blockOrder;
    let order=Array.isArray(pref)?[...new Set([...pref.filter(k=>map.has(k)),...fallback])]:fallback;
    let drag=null,changed=()=>{};
    function arrange(){for(const key of order)group.append(map.get(key));}
    function visible(){return order.filter(k=>!map.get(k).hidden);}
    function move(a,b,after){
      if(a===b||!map.has(a)||!map.has(b))return;
      const next=order.filter(k=>k!==a);next.splice(next.indexOf(b)+Number(after),0,a);
      if(next.join(',')===order.join(','))return;
      order=next;arrange();channel.postMessage({type:'block-order',order});changed();
      document.getElementById('dashboard-order-status').textContent=names[a]+': позиция '+(visible().indexOf(a)+1);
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
      drag=g;g.timer=setTimeout(()=>{if(drag!==g)return;g.active=true;g.el.classList.add('block-grabbed');g.frame=requestAnimationFrame(tick);},360);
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
      if(g.active&&drop&&g.hasMoved&&g.target)move(g.key,g.target.dataset.dashboardBlock,g.after);
    }
    document.addEventListener('pointerup',e=>finish(e,true));
    document.addEventListener('pointercancel',e=>finish(e,false));
    group.addEventListener('contextmenu',e=>{if(e.target.closest('h2'))e.preventDefault();});
    arrange();
    return {names,element:key=>map.get(key),order:()=>[...order],step(key,dir){const i=order.indexOf(key);if(order[i+dir])move(key,order[i+dir],dir>0);},onChange(fn){changed=fn;}};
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
    document.getElementById('deeds-legacy').hidden=false;document.getElementById('deeds-fields').hidden=false;document.getElementById('open-deeds').hidden=false;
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
$('day-profile').onclick = () => channel.postMessage({type:'open-menu'});
$('open-deeds').onclick = () => channel.postMessage({type:'open',to:'deeds'});
$('deeds-fields').onclick = () => { navigate('home'); deedsFrame?.contentWindow?.postMessage({type:'deeds:host-fields'},'*'); };
const shortDay = new Intl.DateTimeFormat('ru', {timeZone:'UTC', day:'numeric', month:'short'});
const weekDots = done => '<span class="week-dots" aria-hidden="true">' + Array.from({length:7}, (_, index) =>
  '<i' + (done(shiftDay(day,index - 6)) ? ' class="on"' : '') + '></i>').join('') + '</span>';
const icon = (path, size, width) => '<svg class="lu-icon" style="--size:' + size + 'px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + width +
  '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
const PLUS = 'M12 5v14M5 12h14', CHECK = 'm5 12.5 4.5 4.5L19 7.5';

// Скрытые блоки хранятся в общем с LU документе, порядок в этом браузере.
const hiddenBlocks = () => new Set(Array.isArray(state.hiddenBlocks) ? state.hiddenBlocks : []);
function applyHiddenBlocks() {
  const hidden = hiddenBlocks();
  for (const key of blocks.order()) blocks.element(key).hidden = hidden.has(key) || (key === 'shooting' && !source.upcomingShootings.length);
}
function renderBlockSettings() {
  const hidden = hiddenBlocks();
  const order = blocks.order().filter(key => key !== 'shooting' || source.upcomingShootings.length);
  $('block-settings').innerHTML = order.map((key, index) =>
    '<div class="lu-row" data-block-row="' + key + '"><label><input type="checkbox" data-show-block="' + key + '"' + (hidden.has(key) ? '' : ' checked') + '><span>' + blocks.names[key] + '</span></label>' +
    [[-1,'Выше','m6 15 6-6 6 6'],[1,'Ниже','m6 9 6 6 6-6']].map(([dir,label,path]) => '<button type="button" class="lu-icon-button" data-move-block="' + key + '" data-dir="' + dir +
      '" aria-label="' + label + ': ' + blocks.names[key] + '"' + (order[index + dir] ? '' : ' disabled') + '>' + icon(path,18,2.2) + '</button>').join('') + '</div>').join('');
}
blocks.onChange(renderBlockSettings);
$('block-settings').addEventListener('click', event => {
  const button = event.target.closest('[data-move-block]');
  if (!button) return;
  const {moveBlock, dir} = button.dataset;
  blocks.step(moveBlock, Number(dir));
  const next = $('block-settings').querySelector('[data-block-row="' + moveBlock + '"] [data-dir="' + dir + '"]');
  (next?.disabled ? next.parentElement.querySelector('button:not(:disabled)') : next)?.focus({preventScroll:true});
});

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
  $('day-quote').textContent = quotes[quoteIndex];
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
  $('plan-habits').innerHTML = habits.map(([id, title]) => {
    const complete = habitDone(id);
    const fromJournal = journalHabit(id) && complete && entry.journalHabitChecks?.[id] !== true && journalHas(id,day);
    return '<label class="plan-task habit-task' + (complete ? ' is-done' : '') + '">' +
      '<span class="task-check"><input type="checkbox" data-habit="' + esc(id) + '"' +
      (complete ? ' checked' : '') +
      '></span><span class="habit-title">' + esc(title) + (fromJournal ? ' <small class="habit-source">Из журнала</small>' : '') + '</span>' +
      weekDots(value => habitDone(id,value)) + '</label>';
  }).join('') || '<p class="lu-empty">Добавь привычку в «Настроить день».</p>';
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
  renderBlockSettings();
  applyHiddenBlocks();
}
const defaultSliders = [['mood','Настроение'],['energy','Энергия'],['calm','Спокойствие']];
const sliderRows = () => (Array.isArray(state.sliderSettings) ? state.sliderSettings : defaultSliders).filter(row => Array.isArray(row) && !row[2]);
const sliderValue = id => { const value = entry.sliders?.[id]; return Number.isFinite(value) ? value : null; };
let sliderNames;
function renderState() {
  const rows = sliderRows();
  $('state-values').innerHTML = rows.map(([id, title]) =>
    '<span><b>' + (sliderValue(id) ?? '—') + '</b><small>' + esc(title) + '</small></span>').join('');
  $('state-values').hidden = !rows.length;
  $('state-tags').textContent = moodSettings.filter(([id]) => entry.moods.includes(id)).map(([, title]) => title).join(', ') || 'Теги дня';
  const names = JSON.stringify(rows);
  if (names !== sliderNames) {
    sliderNames = names;
    $('state-sliders').innerHTML = rows.map(([id, title]) =>
      '<div class="state-slider"><label for="slider-' + esc(id) + '">' + esc(title) + '</label><output></output><button type="button" class="lu-icon-button" data-clear-slider="' + esc(id) +
      '" aria-label="Убрать отметку: ' + esc(title) + '">' + icon('M6 6l12 12M18 6 6 18',16,2.2) + '</button><input type="range" min="0" max="10" step="1" id="slider-' + esc(id) + '" data-slider="' + esc(id) + '"></div>').join('');
  }
  $('state-sliders').querySelectorAll('[data-slider]').forEach(input => {
    const value = sliderValue(input.dataset.slider), row = input.parentElement;
    if (Number(input.value) !== (value ?? 5)) input.value = value ?? 5;
    row.classList.toggle('is-unset', value === null);
    row.querySelector('output').textContent = value ?? '—';
    row.querySelector('button').hidden = value === null;
  });
}
function setSlider(id, value) {
  if (sliderValue(id) === value) return;
  if (!Array.isArray(state.sliderSettings)) state.sliderSettings = defaultSliders;
  const values = entry.sliders ??= {};
  if (value === null) delete values[id]; else values[id] = value;
  save();
}
$('state-sliders').addEventListener('input', event => { event.target.parentElement.querySelector('output').textContent = event.target.value; });
for (const type of ['change','click']) $('state-sliders').addEventListener(type, event => {
  if (event.target.dataset.slider) setSlider(event.target.dataset.slider, Number(event.target.value));
  const clear = type === 'click' && event.target.closest('[data-clear-slider]');
  if (clear) { setSlider(clear.dataset.clearSlider, null); document.getElementById('slider-' + clear.dataset.clearSlider)?.focus({preventScroll:true}); }
});
$('state-toggle').onclick = () => {
  const open = $('state-editor').hidden;
  $('state-editor').hidden = !open;
  $('state-toggle').setAttribute('aria-expanded', String(open));
};
const moodSettings = state.moodSettings ??= moods.map((title, index) => [index, title]);
function renderMoodSettings() {
  const active = moodSettings.filter(([, , archived]) => !archived);
  $('moods').innerHTML = active.map(([id, title]) =>
    '<button type="button" data-mood="' + id + '" aria-pressed="' + entry.moods.includes(id) + '">' + esc(title) + '</button>'
  ).join('') || '<p>Добавь теги в «Настроить день».</p>';
  renderState();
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
  } else if (input.dataset.showBlock) {
    const hidden = hiddenBlocks();
    if (input.checked) hidden.delete(input.dataset.showBlock); else hidden.add(input.dataset.showBlock);
    state.hiddenBlocks = [...hidden];
    const key = input.dataset.showBlock;
    save();
    $('block-settings').querySelector('[data-show-block="' + key + '"]')?.focus({preventScroll:true});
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
  const times = allDay || (startsBefore && endsAfter) ? ['Весь день'] :
    startsBefore ? ['до', end] : endsAfter ? ['с', start] : [start, end];
  const endAt = new Date(calendarInstant(event.end)).toISOString();
  const title = esc(event.title);
  const link = /^https:\\/\\/calendar\\.google\\.com\\//.test(event.url)
    ? '<a href="' + esc(event.url) + '" target="_blank" rel="noopener noreferrer">' + title + '</a>'
    : '<span>' + title + '</span>';
  const location = calendarDetail(event.location || '');
  const description = calendarDetail(event.description || '');
  const open = expandedCalendarEvents.has(event.id);
  const descriptionId = 'event-description-' + index;
  const details = (location ? '<p class="event-detail">' + esc(location) + '</p>' : '') + (description ?
    '<p class="event-detail event-description' + (open ? '' : ' is-collapsed') + '" id="' + descriptionId + '">' + esc(description) + '</p>' +
    '<button class="event-description-toggle" type="button" aria-controls="' + descriptionId + '" aria-expanded="' + open +
    '" data-expand-event="' + index + '" hidden>' + (open ? 'Свернуть' : 'Развернуть') + '</button>' : '');
  const button = (label, path = PLUS, on = '') => '<button class="event-add' + on + '" type="button" data-add-event="' + index + '" aria-label="' + label + ': ' + title + '" title="' + label + '"><span>' + icon(path,14,2.6) + '</span></button>';
  const note = text => '<p class="event-note">' + text + '</p>';
  const linked=deedsCalendar?.get(event.id);
  let status='', action='';
  if (!calendarOffset) {
    if (deedsAccess==='off') { if (entry.plan.includes(eventTaskId(event))) status=note('В плане на сегодня'); else action=button('Добавить в план'); }
    else if(deedsAccess==='error') status=note('Дела временно недоступны.');
    else if(deedsAccess==='enabled'&&deedsCalendar) {
      if (linked?.inactive) { status=note(linked.inactive==='archived'?'Задача в архиве.':'Задача отменена.');action=button('Открыть задачу','m9 5 7 7-7 7'); }
      else if (linked?.done) { status=note('Задача выполнена.');action=button('Открыть задачу',CHECK,' is-done'); }
      else if (linked?.planned) { status=note('В плане на сегодня');action=button('Открыть задачу',CHECK,' is-planned'); }
      else action=button('Добавить в план');
    }
  }
  return '<article class="event" data-end="' + esc(endAt) + '"><div class="event-time">' + times.map(value => '<b>' + value + '</b>').join('') +
    '</div><i class="event-bar" aria-hidden="true"></i><div class="event-body"><div class="event-heading">' + link + '</div>' + details + status + '</div>' + action + '</article>';
}
function renderEvents() {
  $('events').innerHTML = shownEvents().map(eventRow).join('') ||
    '<p class="lu-empty">' + (calendarResult === undefined ? 'Обновляем календарь…' :
      calendarResult?.day !== day ? 'Google Календарь временно недоступен.' : 'На этот день событий нет.') + '</p>';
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
  const heading = headingShort.format(headingDay);
  clock.textContent = heading.charAt(0).toUpperCase() + heading.slice(1);
  markPastEvents(now);
}
updateClock();
setInterval(updateClock, 15000);
const shootRows = rows => rows.map(({d, title, status}) =>
  '<div class="lu-row"><span>' + esc(title || 'Съёмка') + '</span><small>' +
  date(d) + (status ? ' · ' + esc(status) : '') + '</small></div>'
).join('');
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

const mealCount = count => {
  const form = count % 10 === 1 && count % 100 !== 11 ? '' : [2,3,4].includes(count % 10) && ![12,13,14].includes(count % 100) ? 'а' : 'ов';
  return count + ' приём' + form;
};
const healthTiles = [
  ['sleep','Сон',row => sleepDuration(row.v),row => [row.bed != null && row.wake != null ? time(row.bed) + ' – ' + time(row.wake) : '', row.state]],
  ['weight','Вес',row => measurement(row.v,'кг'),() => []],
  ['run','Бег',row => measurement(row.km,'км'),runDetails],
  ['food','Питание',row => mealCount(row.v),() => []],
];
function healthNote(metric) {
  const [record, previous] = source[metric];
  return metric === 'sleep' ? sleepFeedback(source.sleep) : metric === 'weight' ? weightFeedback(record, previous) : record ? runFeedback(record) : '';
}
function renderHealth() {
  $('latest').innerHTML = healthTiles.map(([metric, title, value, details]) => {
    // День сменяется ночью позже полуночи: запись, сделанная между ними, видна, но галочку показанному дню не ставит.
    const last = source[metric][0], today = last?.d.slice(0,10) >= day ? last : undefined, done = healthDays[metric]?.has(day);
    const foot = healthStatus[metric] === 'loading' ? 'Загружаем…' : healthStatus[metric] === 'unavailable' ? 'Журнал недоступен' :
      !last ? 'Записей пока нет' : [...(today ? [] : [value(last)]), ...details(last), today ? '' : shortDay.format(new Date(last.d.slice(0,10)))].filter(Boolean).join(' · ');
    return '<article data-metric="' + metric + '"><div class="tile-head"><h3>' + title + '</h3>' + weekDots(value => healthDays[metric]?.has(value)) +
      (done ? '<span class="tile-mark on" role="img" aria-label="Записано сегодня" title="Записано сегодня">' + icon(CHECK,13,3) + '</span>' : '<span class="tile-mark" aria-hidden="true">' + icon(PLUS,13,3) + '</span>') +
      '</div><b' + (today ? '' : ' class="is-empty"') + '>' + esc(today ? value(today) : '—') + '</b><p>' + esc(foot) + '</p><button class="health-metric-link" type="button" data-open-health="' +
      metric + '" aria-label="Открыть дневник: ' + title + '"></button></article>';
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
  const note = healthNote(metric);
  return '<section><h2>' + name + ' · ' + unit + '</h2>' + status + chartSummary(name, unit, values) + (note ? '<p class="metric-note">' + esc(note) + '</p>' : '') +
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
const routes = ['home','customize','picker','habits','mood-settings','progress'];
let shownRoute = 'home';
function navigate(id) {
  if (!routes.includes(id)) return;
  routes.forEach(route => { $(route).hidden = route !== id; });
  shownRoute = id;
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
  const target = link.getAttribute('href').slice(1);
  // У «Статистики» свой адрес: её открывают из меню, и «Назад» возвращает в день.
  if (target === 'progress') channel.postMessage({type:'open',to:'stats'});
  else if (shownRoute === 'progress') channel.postMessage({type:'open',to:'day'});
  navigate(target);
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
  const period = document.querySelector('#progress > .task-filters');
  const toolbar = document.querySelector('#picker .picker-toolbar');
  for (const [control, inset] of [[period,0],[toolbar,0]]) {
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
      $('deeds-slot').hidden=true;$('deeds-legacy').hidden=$('deeds-fields').hidden=$('open-deeds').hidden=true;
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
  if (data.type === 'view') {
    if (data.view === 'stats' ? shownRoute !== 'progress' : shownRoute === 'progress') navigate(data.view === 'stats' ? 'progress' : 'home');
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
navigate(event.data.view === 'stats' ? 'progress' : 'home');
});
<\/script></html>
`,_=i(),v=t(g),y=`Не удалось сохранить. Нажми «Повторить» или продолжи редактирование.`,b=`Дашборд изменился в другом окне. Обнови страницу, чтобы загрузить актуальные данные.`,x={day:`/`,stats:`/s/dashboard/stats`,deeds:`/s/deeds`};function S({userId:t,name:n,appearance:i,view:g}){let S=(0,h.useRef)(null),[C,w]=(0,h.useState)(),[T,E]=(0,h.useState)(0),[D,O]=(0,h.useState)(0),[k,A]=(0,h.useState)(!1),[j,M]=(0,h.useState)(!1),[N,P]=(0,h.useState)(),F=(0,h.useMemo)(()=>N&&{mount:(e,t,n)=>N.postMessage({type:`mount-deeds`,html:e,init:t},[n]),overlay:M,height:e=>N.postMessage({type:`deeds-height`,height:e}),access:e=>N.postMessage({type:`deeds-access`,status:e})},[N]),I=(0,h.useRef)(null),L=(0,h.useRef)(null),R=(0,h.useRef)(null),z=(0,h.useRef)(!1),B=(0,h.useRef)(0),V=(0,h.useRef)(!1);(0,h.useEffect)(()=>{let e=!0;return a.from(`private_dashboards`).select(`snapshot,state,revision`).eq(`owner_id`,t).maybeSingle().then(({data:t,error:n})=>{e&&w(n?`error`:t??`denied`)}),()=>{e=!1}},[T,t]),(0,h.useEffect)(()=>()=>{I.current?.close(),I.current=null},[]),(0,h.useEffect)(()=>{let e=S.current?.closest(`.sh-main`);if(e&&(k||j))return e.setAttribute(`data-frame-overlay`,`true`),()=>e.removeAttribute(`data-frame-overlay`)},[k,j]);function H(){let t=S.current,n=t?.closest(`.sh-main`);if(!t||!n)return;let r=n.getBoundingClientRect(),i=t.getBoundingClientRect(),a=e(),o=Math.max(r.top,i.top,a.top),s=document.querySelector(`#sh-root .sh-bottom-nav`)?.getBoundingClientRect(),l=Math.min(r.bottom,a.bottom,s?.height?s.top:1/0);I.current?.postMessage({type:`viewport`,offset:Math.max(0,o-i.top),pinOffset:Math.max(0,r.top-i.top),height:Math.max(0,l-o),keyboard:a.keyboard,desktop:c()})}(0,h.useEffect)(()=>{if(S.current?.closest(`.sh-main`))return r(H)},[C]),(0,h.useEffect)(()=>{I.current?.postMessage({type:`theme`,appearance:i})},[i]);let U=(0,h.useRef)(g);U.current=g,(0,h.useEffect)(()=>{I.current?.postMessage({type:`view`,view:g})},[g]);async function W(){if(!(z.current||V.current||!R.current)){for(z.current=!0;R.current&&!V.current;){let e=R.current;R.current=null;let{data:n,error:r}=await a.from(`private_dashboards`).update({state:e}).eq(`owner_id`,t).eq(`revision`,B.current).select(`revision`).maybeSingle();if(r||!n){R.current??(R.current=e),V.current=!r,I.current?.postMessage({type:`save-status`,message:V.current?b:y,retry:!V.current});break}B.current=n.revision,I.current?.postMessage({type:`save-status`,message:``})}z.current=!1}}(0,h.useEffect)(()=>{let e=()=>{document.hidden||L.current?.()};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`focus`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`focus`,e),window.removeEventListener(`pageshow`,e)}},[]);function G(e){let r=S.current?.contentWindow;if(!r)return;I.current?.close();let o=new MessageChannel;I.current=o.port1,B.current=e.revision;let l=!1;async function d(){if(!(l||I.current!==o.port1)){l=!0;try{let e=await m(t);I.current===o.port1&&o.port1.postMessage({type:`health`,metrics:e})}catch{I.current===o.port1&&o.port1.postMessage({type:`health`,metrics:null})}finally{l=!1}}}L.current=()=>void d();let f=!1;async function h(){if(!f){f=!0;try{let{data:e,error:t}=await a.functions.invoke(`dashboard-calendar`);I.current===o.port1&&o.port1.postMessage({type:`calendar`,result:t?null:e})}catch{I.current===o.port1&&o.port1.postMessage({type:`calendar`,result:null})}finally{f=!1}}}let g=`shatrovy.dashboard.block-order.`+t,_=[`calendar`,`habits`,`mood`,`shooting`,`health`],v=e=>Array.isArray(e)&&e.length===_.length&&new Set(e).size===_.length&&e.every(e=>_.includes(e)),y=null;try{y=JSON.parse(localStorage.getItem(g)??`null`)}catch{}o.port1.onmessage=({data:e})=>{if(e?.type===`block-order`){if(v(e.order))try{localStorage.setItem(g,JSON.stringify(e.order))}catch{}}else if(e?.type===`block-scroll`)Number.isFinite(e.dy)&&S.current?.closest(`.sh-main`)?.scrollBy(0,Math.min(20,Math.max(-20,e.dy)));else if(e?.type===`open-health-preview`)window.location.hash=u(`/s/health`+(p(e.kind)?`/`+e.kind:``));else if(e?.type===`open-menu`)s();else if(e?.type===`open`)typeof e.to==`string`&&Object.prototype.hasOwnProperty.call(x,e.to)&&(window.location.hash=u(x[e.to]));else if(e?.type===`refresh-health`)d();else if(e?.type===`refresh-calendar`)h();else if(e?.type===`overlay`)A(e.open===!0);else if(e?.type===`resize`)Number.isFinite(e.height)&&e.height>0&&O(Math.ceil(e.height));else if(e?.type===`scroll-to-top`)S.current?.closest(`.sh-main`)?.scrollTo(0,0),H();else{if(e?.type===`save`&&e.state&&typeof e.state==`object`&&!Array.isArray(e.state))R.current=e.state;else if(e?.type!==`retry`)return;W()}};let b={...e.snapshot,sleep:[],weight:[],run:[],food:[],events:[]};r.postMessage({type:`dashboard:init`,snapshot:b,state:e.state,name:n,view:U.current,appearance:i,desktop:c(),blockOrder:v(y)?y:null},`*`,[o.port2]),A(!1),M(!1),P(o.port1),H(),h(),d()}return C?C===`denied`?(0,_.jsx)(l,{}):C===`error`?(0,_.jsx)(o,{message:`Не удалось загрузить личный дашборд.`,onRetry:()=>{w(void 0),E(e=>e+1)}}):(0,_.jsxs)(`div`,{className:`sh-dashboard-page`,children:[(0,_.jsxs)(`header`,{className:`sh-dashboard-header`,children:[(0,_.jsx)(`a`,{className:`sh-dashboard-back`,href:u(`/`),children:`← Разделы`}),(0,_.jsx)(`h1`,{className:`sh-page-title`,children:`Мой дашборд`})]}),F&&(0,_.jsx)(f,{userId:t,appearance:i,mode:`dashboard`,embedded:F}),(0,_.jsx)(`iframe`,{ref:S,title:`Мой дашборд`,sandbox:`allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox`,srcDoc:v,onLoad:()=>G(C),height:D,className:`sh-dashboard-frame`})]}):(0,_.jsx)(d,{layout:`dashboard`})}export{S as DashboardPage};