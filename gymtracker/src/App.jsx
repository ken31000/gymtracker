import React, { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const EXERCISES = [
  { id: "chest_press", name: "チェストプレスマシン", category: "胸", type: "マシン", muscle: "大胸筋" },
  { id: "pec_deck", name: "ペックデッキフライ", category: "胸", type: "マシン", muscle: "大胸筋" },
  { id: "cable_crossover", name: "ケーブルクロスオーバー", category: "胸", type: "マシン", muscle: "大胸筋" },
  { id: "incline_chest_press", name: "インクラインチェストプレスマシン", category: "胸", type: "マシン", muscle: "大胸筋上部" },
  { id: "smith_bench", name: "スミスベンチプレス", category: "胸", type: "マシン", muscle: "大胸筋" },
  { id: "incline_smith_bench", name: "インクラインスミスベンチプレス", category: "胸", type: "マシン", muscle: "大胸筋上部" },
  { id: "decline_smith_bench", name: "デクラインスミスベンチプレス", category: "胸", type: "マシン", muscle: "大胸筋下部" },
  { id: "db_bench_press", name: "ダンベルベンチプレス", category: "胸", type: "ダンベル", muscle: "大胸筋" },
  { id: "db_incline_press", name: "ダンベルインクラインプレス", category: "胸", type: "ダンベル", muscle: "大胸筋上部" },
  { id: "db_decline_press", name: "ダンベルデクラインプレス", category: "胸", type: "ダンベル", muscle: "大胸筋下部" },
  { id: "db_fly", name: "ダンベルフライ", category: "胸", type: "ダンベル", muscle: "大胸筋" },
  { id: "db_incline_fly", name: "ダンベルインクラインフライ", category: "胸", type: "ダンベル", muscle: "大胸筋上部" },
  { id: "db_pullover", name: "ダンベルプルオーバー", category: "胸", type: "ダンベル", muscle: "大胸筋・広背筋" },
  { id: "tube_chest_press", name: "チューブチェストプレス", category: "胸", type: "チューブ", muscle: "大胸筋" },
  { id: "tube_fly", name: "チューブフライ", category: "胸", type: "チューブ", muscle: "大胸筋" },
  { id: "tube_crossover", name: "チューブクロスオーバー", category: "胸", type: "チューブ", muscle: "大胸筋" },
  { id: "lat_pulldown", name: "ラットプルダウン", category: "背中", type: "マシン", muscle: "広背筋" },
  { id: "seated_row", name: "シーテッドケーブルロウ", category: "背中", type: "マシン", muscle: "広背筋" },
  { id: "tbar_row", name: "Tバーロウマシン", category: "背中", type: "マシン", muscle: "広背筋" },
  { id: "assisted_pullup", name: "アシステッドチンアップ", category: "背中", type: "マシン", muscle: "広背筋" },
  { id: "back_extension", name: "バックエクステンション", category: "背中", type: "マシン", muscle: "脊柱起立筋" },
  { id: "rowing_machine", name: "ロウイングマシン", category: "背中", type: "マシン", muscle: "広背筋" },
  { id: "straight_arm_pulldown", name: "ストレートアームプルダウン", category: "背中", type: "マシン", muscle: "広背筋" },
  { id: "db_row", name: "ダンベルワンハンドロウ", category: "背中", type: "ダンベル", muscle: "広背筋" },
  { id: "db_bent_row", name: "ダンベルベントオーバーロウ", category: "背中", type: "ダンベル", muscle: "広背筋" },
  { id: "db_shrug", name: "ダンベルシュラッグ", category: "背中", type: "ダンベル", muscle: "僧帽筋" },
  { id: "db_deadlift", name: "ダンベルデッドリフト", category: "背中", type: "ダンベル", muscle: "脊柱起立筋・大臀筋" },
  { id: "tube_row", name: "チューブロウ", category: "背中", type: "チューブ", muscle: "広背筋" },
  { id: "tube_pulldown", name: "チューブラットプルダウン", category: "背中", type: "チューブ", muscle: "広背筋" },
  { id: "tube_face_pull", name: "チューブフェイスプル", category: "背中", type: "チューブ", muscle: "僧帽筋・三角筋後部" },
  { id: "shoulder_press", name: "ショルダープレスマシン", category: "肩", type: "マシン", muscle: "三角筋" },
  { id: "lateral_raise_machine", name: "ラテラルレイズマシン", category: "肩", type: "マシン", muscle: "三角筋中部" },
  { id: "rear_delt_fly", name: "リアデルトフライマシン", category: "肩", type: "マシン", muscle: "三角筋後部" },
  { id: "cable_lateral", name: "ケーブルラテラルレイズ", category: "肩", type: "マシン", muscle: "三角筋中部" },
  { id: "smith_shoulder_press", name: "スミスショルダープレス", category: "肩", type: "マシン", muscle: "三角筋" },
  { id: "cable_face_pull", name: "ケーブルフェイスプル", category: "肩", type: "マシン", muscle: "三角筋後部" },
  { id: "db_shoulder_press", name: "ダンベルショルダープレス", category: "肩", type: "ダンベル", muscle: "三角筋" },
  { id: "db_lateral_raise", name: "ダンベルラテラルレイズ", category: "肩", type: "ダンベル", muscle: "三角筋中部" },
  { id: "db_front_raise", name: "ダンベルフロントレイズ", category: "肩", type: "ダンベル", muscle: "三角筋前部" },
  { id: "db_rear_delt_fly", name: "ダンベルリアデルトフライ", category: "肩", type: "ダンベル", muscle: "三角筋後部" },
  { id: "db_arnold_press", name: "アーノルドプレス", category: "肩", type: "ダンベル", muscle: "三角筋" },
  { id: "db_upright_row", name: "ダンベルアップライトロウ", category: "肩", type: "ダンベル", muscle: "三角筋・僧帽筋" },
  { id: "tube_shoulder_press", name: "チューブショルダープレス", category: "肩", type: "チューブ", muscle: "三角筋" },
  { id: "tube_lateral_raise", name: "チューブラテラルレイズ", category: "肩", type: "チューブ", muscle: "三角筋中部" },
  { id: "tube_front_raise", name: "チューブフロントレイズ", category: "肩", type: "チューブ", muscle: "三角筋前部" },
  { id: "tube_rear_delt", name: "チューブリアデルト", category: "肩", type: "チューブ", muscle: "三角筋後部" },
  { id: "tube_upright_row", name: "チューブアップライトロウ", category: "肩", type: "チューブ", muscle: "三角筋・僧帽筋" },
  { id: "cable_curl", name: "ケーブルカール", category: "腕", type: "マシン", muscle: "上腕二頭筋" },
  { id: "cable_pushdown", name: "ケーブルプッシュダウン", category: "腕", type: "マシン", muscle: "上腕三頭筋" },
  { id: "preacher_curl", name: "プリチャーカールマシン", category: "腕", type: "マシン", muscle: "上腕二頭筋" },
  { id: "tricep_machine", name: "トライセプスマシン", category: "腕", type: "マシン", muscle: "上腕三頭筋" },
  { id: "cable_overhead_tricep", name: "ケーブルオーバーヘッドトライセプス", category: "腕", type: "マシン", muscle: "上腕三頭筋" },
  { id: "db_curl", name: "ダンベルカール", category: "腕", type: "ダンベル", muscle: "上腕二頭筋" },
  { id: "db_hammer_curl", name: "ダンベルハンマーカール", category: "腕", type: "ダンベル", muscle: "上腕筋・腕橈骨筋" },
  { id: "db_concentration_curl", name: "コンセントレーションカール", category: "腕", type: "ダンベル", muscle: "上腕二頭筋" },
  { id: "db_incline_curl", name: "インクラインダンベルカール", category: "腕", type: "ダンベル", muscle: "上腕二頭筋" },
  { id: "db_overhead_tricep", name: "ダンベルオーバーヘッドトライセプス", category: "腕", type: "ダンベル", muscle: "上腕三頭筋" },
  { id: "db_kickback", name: "ダンベルキックバック", category: "腕", type: "ダンベル", muscle: "上腕三頭筋" },
  { id: "db_reverse_curl", name: "ダンベルリバースカール", category: "腕", type: "ダンベル", muscle: "腕橈骨筋" },
  { id: "db_wrist_curl", name: "ダンベルリストカール", category: "腕", type: "ダンベル", muscle: "前腕屈筋群" },
  { id: "tube_curl", name: "チューブカール", category: "腕", type: "チューブ", muscle: "上腕二頭筋" },
  { id: "tube_hammer_curl", name: "チューブハンマーカール", category: "腕", type: "チューブ", muscle: "上腕筋" },
  { id: "tube_pushdown", name: "チューブプッシュダウン", category: "腕", type: "チューブ", muscle: "上腕三頭筋" },
  { id: "tube_overhead_tricep", name: "チューブオーバーヘッドトライセプス", category: "腕", type: "チューブ", muscle: "上腕三頭筋" },
  { id: "leg_press", name: "レッグプレス", category: "脚", type: "マシン", muscle: "大腿四頭筋" },
  { id: "leg_curl", name: "レッグカール", category: "脚", type: "マシン", muscle: "ハムストリングス" },
  { id: "leg_extension", name: "レッグエクステンション", category: "脚", type: "マシン", muscle: "大腿四頭筋" },
  { id: "leg_abduction", name: "レッグアブダクション", category: "脚", type: "マシン", muscle: "中殿筋" },
  { id: "leg_adduction", name: "レッグアダクション", category: "脚", type: "マシン", muscle: "内転筋" },
  { id: "calf_raise", name: "カーフレイズマシン", category: "脚", type: "マシン", muscle: "腓腹筋" },
  { id: "hip_thrust_machine", name: "ヒップスラストマシン", category: "脚", type: "マシン", muscle: "大臀筋" },
  { id: "smith_squat", name: "スミススクワット", category: "脚", type: "マシン", muscle: "大腿四頭筋" },
  { id: "hack_squat", name: "ハックスクワットマシン", category: "脚", type: "マシン", muscle: "大腿四頭筋" },
  { id: "seated_leg_curl", name: "シーテッドレッグカール", category: "脚", type: "マシン", muscle: "ハムストリングス" },
  { id: "standing_calf_machine", name: "スタンディングカーフマシン", category: "脚", type: "マシン", muscle: "腓腹筋" },
  { id: "glute_kickback_machine", name: "グルートキックバックマシン", category: "脚", type: "マシン", muscle: "大臀筋" },
  { id: "db_squat", name: "ダンベルスクワット", category: "脚", type: "ダンベル", muscle: "大腿四頭筋" },
  { id: "db_lunge", name: "ダンベルランジ", category: "脚", type: "ダンベル", muscle: "大腿四頭筋・大臀筋" },
  { id: "db_rdl", name: "ダンベルルーマニアンデッドリフト", category: "脚", type: "ダンベル", muscle: "ハムストリングス" },
  { id: "db_sumo_squat", name: "ダンベルスモウスクワット", category: "脚", type: "ダンベル", muscle: "内転筋・大臀筋" },
  { id: "db_step_up", name: "ダンベルステップアップ", category: "脚", type: "ダンベル", muscle: "大腿四頭筋・大臀筋" },
  { id: "db_hip_thrust", name: "ダンベルヒップスラスト", category: "脚", type: "ダンベル", muscle: "大臀筋" },
  { id: "db_calf_raise", name: "ダンベルカーフレイズ", category: "脚", type: "ダンベル", muscle: "腓腹筋" },
  { id: "db_curtsy_lunge", name: "ダンベルカーテシーランジ", category: "脚", type: "ダンベル", muscle: "大臀筋・中殿筋" },
  { id: "tube_squat", name: "チューブスクワット", category: "脚", type: "チューブ", muscle: "大腿四頭筋" },
  { id: "tube_hip_thrust", name: "チューブヒップスラスト", category: "脚", type: "チューブ", muscle: "大臀筋" },
  { id: "tube_kickback", name: "チューブグルートキックバック", category: "脚", type: "チューブ", muscle: "大臀筋" },
  { id: "tube_abduction", name: "チューブアブダクション", category: "脚", type: "チューブ", muscle: "中殿筋" },
  { id: "tube_calf_raise", name: "チューブカーフレイズ", category: "脚", type: "チューブ", muscle: "腓腹筋" },
  { id: "tube_leg_curl", name: "チューブレッグカール", category: "脚", type: "チューブ", muscle: "ハムストリングス" },
  { id: "tube_lunge", name: "チューブランジ", category: "脚", type: "チューブ", muscle: "大腿四頭筋・大臀筋" },
  { id: "tube_side_walk", name: "チューブサイドウォーク", category: "脚", type: "チューブ", muscle: "中殿筋" },
  { id: "abdominal", name: "アブドミナルマシン", category: "体幹", type: "マシン", muscle: "腹直筋" },
  { id: "cable_crunch", name: "ケーブルクランチ", category: "体幹", type: "マシン", muscle: "腹直筋" },
  { id: "rotary_torso", name: "ロータリートルソー", category: "体幹", type: "マシン", muscle: "腹斜筋" },
  { id: "hip_flexor", name: "ヒップフレクサーマシン", category: "体幹", type: "マシン", muscle: "腸腰筋" },
  { id: "db_side_bend", name: "ダンベルサイドベンド", category: "体幹", type: "ダンベル", muscle: "腹斜筋" },
  { id: "db_russian_twist", name: "ダンベルロシアンツイスト", category: "体幹", type: "ダンベル", muscle: "腹斜筋" },
  { id: "db_wood_chop", name: "ダンベルウッドチョップ", category: "体幹", type: "ダンベル", muscle: "腹斜筋・体幹全体" },
  { id: "tube_crunch", name: "チューブクランチ", category: "体幹", type: "チューブ", muscle: "腹直筋" },
  { id: "tube_rotation", name: "チューブローテーション", category: "体幹", type: "チューブ", muscle: "腹斜筋" },
  { id: "tube_pallof_press", name: "チューブパロフプレス", category: "体幹", type: "チューブ", muscle: "体幹全体" },
  { id: "tube_woodchop", name: "チューブウッドチョップ", category: "体幹", type: "チューブ", muscle: "腹斜筋" },
];

const GRIPS = [
  { id: "over",     label: "オーバーグリップ",  sub: "順手 - 前向き" },
  { id: "under",    label: "アンダーグリップ",  sub: "逆手 - 手前向き" },
  { id: "parallel", label: "パラレルグリップ",  sub: "手のひらが向き合う" },
];
const MAKERS = ["Life Fitness", "Precor", "Technogym", "Matrix", "その他"];
const MACHINE_SETTING_TYPES = ["シート高さ","シート前後","シート角度","バックパッド位置","バックパッド角度","アームパッド高さ","チェストパッド位置","ロールパッド位置","アーム幅","ケーブル高さ"];
const CAT_COLOR = { "胸":"#ef4444","背中":"#3b82f6","肩":"#f59e0b","腕":"#a855f7","脚":"#22c55e","体幹":"#06b6d4" };
const TYPE_COLOR = { "マシン":"#475569","ダンベル":"#b45309","チューブ":"#0e7490" };
const STORAGE_KEY = "gym-tracker-v3";
const NOTES_KEY = "gym-tracker-notes-v1";
const WEEK_DAYS = ["日","月","火","水","木","金","土"];
const exMap = Object.fromEntries(EXERCISES.map(function(e) { return [e.id, e]; }));

function typeTagStyle(t) { return { background:TYPE_COLOR[t]+"33", color:TYPE_COLOR[t], border:"1px solid "+TYPE_COLOR[t]+"55", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700 }; }

function calcVol(sets) { return sets.reduce(function(acc, s) { return acc + s.weight * s.reps; }, 0); }
function fmtTime(sec) { var m = Math.floor(sec / 60); var s = sec % 60; return (m > 0 ? m + "分" : "") + s + "秒"; }

function loadData() {
  return window.storage.get(STORAGE_KEY).then(function(r) { return r ? JSON.parse(r.value) : {}; }).catch(function() { return {}; });
}
function saveData(d) { return window.storage.set(STORAGE_KEY, JSON.stringify(d)).catch(function() {}); }

function loadNotes() {
  return window.storage.get(NOTES_KEY).then(function(r) { return r ? JSON.parse(r.value) : {}; }).catch(function() { return {}; });
}
function saveNotes(n) { return window.storage.set(NOTES_KEY, JSON.stringify(n)).catch(function() {}); }

function buildDailyLog(records) {
  var log = {};
  Object.entries(records).forEach(function(entry) {
    var exId = entry[0], sessions = entry[1];
    sessions.forEach(function(s) {
      if (!log[s.date]) log[s.date] = [];
      log[s.date].push({ exId: exId, sets: s.sets, machineSettings: s.machineSettings || [], maker: s.maker || "", grip: s.grip || "" });
    });
  });
  return log;
}

// ─── calc streak ───
function calcStreak(dailyLog) {
  var today = new Date();
  var streak = 0;
  for (var i = 0; i < 365; i++) {
    var d = new Date(today);
    d.setDate(d.getDate() - i);
    var key = d.toLocaleDateString("ja-JP");
    if (dailyLog[key]) { streak++; } else if (i > 0) { break; }
  }
  return streak;
}

// ─── parse ja-JP date ───
function parseJaDate(str) {
  // "2024/3/5" → Date
  var parts = str.split("/");
  return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
}

function MachineChips(props) {
  var session = props.session;
  var chips = (session.machineSettings || []).filter(function(s) { return s.value; });
  var gripObj = session.grip ? GRIPS.find(function(g) { return g.id === session.grip; }) : null;
  var gripLabel = gripObj ? gripObj.label : "";
  if (!session.maker && !gripLabel && !chips.length) return null;
  return (
    <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginTop:6 }}>
      {session.maker ? <span style={{ background:"#1a1020", border:"1px solid #a855f744", borderRadius:6, padding:"3px 9px", fontSize:11, color:"#a855f7" }}>{"🏭 " + session.maker}</span> : null}
      {gripLabel ? <span style={{ background:"#0f1a2e", border:"1px solid #3b82f644", borderRadius:6, padding:"3px 9px", fontSize:11, color:"#60a5fa" }}>{"✋ " + gripLabel}</span> : null}
      {chips.map(function(s) {
        return <span key={s.type} style={{ background:"#1a1200", border:"1px solid #f59e0b44", borderRadius:6, padding:"3px 9px", fontSize:11, color:"#f59e0b" }}>{"⚙️ " + s.type + ": " + s.value}</span>;
      })}
    </div>
  );
}

function ValuePicker(props) {
  return (
    <div style={{ marginTop:5 }}>
      <div style={{ display:"flex", gap:3, marginBottom:3 }}>
        {[1,2,3,4,5,6,7,8,9,10].map(function(n) {
          var active = props.value === n;
          return <button key={n} onClick={function() { props.onChange(active ? null : n); }} style={{ flex:1, background:active?"#f59e0b":"#1a1a1a", border:"1px solid "+(active?"#f59e0b":"#2a2a2a"), borderRadius:5, padding:"5px 0", color:active?"#000":"#555", fontSize:11, cursor:"pointer", fontWeight:active?800:400 }}>{n}</button>;
        })}
      </div>
      <div style={{ display:"flex", gap:3 }}>
        {[11,12,13,14,15,16,17,18,19,20].map(function(n) {
          var active = props.value === n;
          return <button key={n} onClick={function() { props.onChange(active ? null : n); }} style={{ flex:1, background:active?"#f59e0b":"#1a1a1a", border:"1px solid "+(active?"#f59e0b":"#2a2a2a"), borderRadius:5, padding:"5px 0", color:active?"#000":"#555", fontSize:11, cursor:"pointer", fontWeight:active?800:400 }}>{n}</button>;
        })}
      </div>
    </div>
  );
}

// ════════════════════════════════════════
// 📈 Progress Graph Component
// ════════════════════════════════════════
function ProgressGraph({ sessions, catColor }) {
  var [metric, setMetric] = useState("weight"); // "weight" | "volume" | "reps"

  if (!sessions || sessions.length < 2) {
    return (
      <div style={{ textAlign:"center", padding:"18px 0", color:"#333", fontSize:12 }}>
        記録が2件以上になるとグラフが表示されます
      </div>
    );
  }

  var data = sessions.slice().reverse().map(function(s) {
    var maxW = s.sets.length ? Math.max.apply(null, s.sets.map(function(x) { return x.weight; })) : 0;
    var maxR = s.sets.length ? Math.max.apply(null, s.sets.map(function(x) { return x.reps; })) : 0;
    var vol = calcVol(s.sets);
    // short date label
    var parts = s.date.split("/");
    var label = (parts[1] || "") + "/" + (parts[2] || "");
    return { date: label, weight: maxW, reps: maxR, volume: vol };
  });

  var metricKey = metric === "weight" ? "weight" : metric === "reps" ? "reps" : "volume";
  var metricLabel = metric === "weight" ? "最大重量 (kg)" : metric === "reps" ? "最大回数 (回)" : "ボリューム (kg)";

  var btnStyle = function(active) { return {
    flex:1, background:active ? (catColor + "33") : "#1a1a1a",
    border:"1px solid " + (active ? catColor : "#2a2a2a"),
    color: active ? catColor : "#555", borderRadius:8, padding:"5px 0",
    fontSize:11, cursor:"pointer", fontWeight: active ? 700 : 400
  }; };

  return (
    <div>
      <div style={{ display:"flex", gap:5, marginBottom:10 }}>
        <button style={btnStyle(metric==="weight")} onClick={function() { setMetric("weight"); }}>最大重量</button>
        <button style={btnStyle(metric==="reps")} onClick={function() { setMetric("reps"); }}>最大回数</button>
        <button style={btnStyle(metric==="volume")} onClick={function() { setMetric("volume"); }}>ボリューム</button>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top:4, right:8, left:-18, bottom:0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e1e" />
          <XAxis dataKey="date" tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill:"#555", fontSize:10 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background:"#161616", border:"1px solid #2a2a2a", borderRadius:8, fontSize:12 }}
            labelStyle={{ color:"#888" }}
            itemStyle={{ color: catColor }}
          />
          <Line
            type="monotone"
            dataKey={metricKey}
            name={metricLabel}
            stroke={catColor}
            strokeWidth={2}
            dot={{ fill: catColor, r:3, strokeWidth:0 }}
            activeDot={{ r:5, fill: catColor }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ════════════════════════════════════════
// 📅 Training Calendar Component
// ════════════════════════════════════════
function TrainingCalendar({ dailyLog }) {
  var today = new Date();
  var [year, setYear] = useState(today.getFullYear());
  var [month, setMonth] = useState(today.getMonth()); // 0-indexed

  var streak = calcStreak(dailyLog);

  // build set of workout date strings for this month
  var workoutDates = new Set(Object.keys(dailyLog));

  // first day of month
  var firstDay = new Date(year, month, 1);
  var startDow = firstDay.getDay(); // 0=Sun
  var daysInMonth = new Date(year, month + 1, 0).getDate();

  // cells: null for padding, number for day
  var cells = [];
  for (var i = 0; i < startDow; i++) cells.push(null);
  for (var d = 1; d <= daysInMonth; d++) cells.push(d);
  // pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  function prevMonth() {
    if (month === 0) { setYear(year - 1); setMonth(11); }
    else setMonth(month - 1);
  }
  function nextMonth() {
    var ny = year, nm = month + 1;
    if (nm > 11) { ny++; nm = 0; }
    if (ny > today.getFullYear() || (ny === today.getFullYear() && nm > today.getMonth())) return;
    setYear(ny); setMonth(nm);
  }
  var isNextDisabled = year > today.getFullYear() || (year === today.getFullYear() && month >= today.getMonth());

  // workout count for this month
  var monthCount = 0;
  for (var dd = 1; dd <= daysInMonth; dd++) {
    var testDate = new Date(year, month, dd).toLocaleDateString("ja-JP");
    if (workoutDates.has(testDate)) monthCount++;
  }

  var totalDays = Object.keys(dailyLog).length;
  var totalSets = Object.values(dailyLog).reduce(function(s, entries) {
    return s + entries.reduce(function(s2, e) { return s2 + e.sets.length; }, 0);
  }, 0);

  return (
    <div>
      {/* Streak banner */}
      <div style={{ background: streak > 0 ? "linear-gradient(135deg, #0f2a00 0%, #0d1a00 100%)" : "#111", border:"1px solid " + (streak > 0 ? "#22c55e44" : "#1e1e1e"), borderRadius:14, padding:"14px 16px", marginBottom:14, display:"flex", alignItems:"center", gap:14 }}>
        <div style={{ fontSize:36 }}>{streak > 6 ? "🔥" : streak > 2 ? "⚡" : streak > 0 ? "✅" : "💤"}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:11, color: streak > 0 ? "#4ade80" : "#444", fontWeight:700 }}>
            {streak > 0 ? "連続記録" : "ストリーク"}
          </div>
          <div style={{ fontSize:28, fontWeight:900, color: streak > 0 ? "#4ade80" : "#333", lineHeight:1.1 }}>
            {streak}<span style={{ fontSize:14, fontWeight:400, color: streak > 0 ? "#4ade80" : "#333" }}>日</span>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:6, alignItems:"flex-end" }}>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:18, fontWeight:800, color:"#3b82f6" }}>{totalDays}<span style={{ fontSize:11, fontWeight:400, color:"#555" }}>日</span></div>
            <div style={{ fontSize:10, color:"#555" }}>累計トレーニング</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:18, fontWeight:800, color:"#f59e0b" }}>{totalSets}<span style={{ fontSize:11, fontWeight:400, color:"#555" }}>セット</span></div>
            <div style={{ fontSize:10, color:"#555" }}>累計セット数</div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div style={{ background:"#161616", border:"1px solid #222", borderRadius:14, overflow:"hidden" }}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", padding:"12px 16px", borderBottom:"1px solid #1e1e1e" }}>
          <button onClick={prevMonth} style={{ background:"none", border:"1px solid #2a2a2a", borderRadius:8, padding:"4px 10px", color:"#888", cursor:"pointer", fontSize:16 }}>‹</button>
          <div style={{ flex:1, textAlign:"center" }}>
            <div style={{ fontWeight:800, fontSize:16 }}>{year + "年 " + (month + 1) + "月"}</div>
            <div style={{ fontSize:11, color:"#555", marginTop:1 }}>{"今月 " + monthCount + "回"}</div>
          </div>
          <button onClick={nextMonth} disabled={isNextDisabled} style={{ background:"none", border:"1px solid " + (isNextDisabled?"#1a1a1a":"#2a2a2a"), borderRadius:8, padding:"4px 10px", color: isNextDisabled ? "#333" : "#888", cursor: isNextDisabled ? "default" : "pointer", fontSize:16 }}>›</button>
        </div>

        {/* Weekday headers */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7, 1fr)", padding:"8px 12px 0" }}>
          {WEEK_DAYS.map(function(w, i) {
            return <div key={w} style={{ textAlign:"center", fontSize:11, color: i===0?"#ef4444":i===6?"#3b82f6":"#555", fontWeight:700, paddingBottom:6 }}>{w}</div>;
          })}
        </div>

        {/* Day cells */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7, 1fr)", gap:3, padding:"0 12px 12px" }}>
          {cells.map(function(day, idx) {
            if (!day) return <div key={"pad"+idx} />;
            var cellDate = new Date(year, month, day).toLocaleDateString("ja-JP");
            var hasWorkout = workoutDates.has(cellDate);
            var isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            var isFuture = new Date(year, month, day) > today;
            var dow = (startDow + (day - 1)) % 7;
            var entriesForDay = dailyLog[cellDate] || [];
            var catColors = [];
            entriesForDay.forEach(function(e) {
              var ex = exMap[e.exId];
              if (ex && catColors.indexOf(CAT_COLOR[ex.category]) === -1) catColors.push(CAT_COLOR[ex.category]);
            });

            return (
              <div key={day} style={{
                aspectRatio:"1",
                borderRadius:8,
                display:"flex",
                flexDirection:"column",
                alignItems:"center",
                justifyContent:"center",
                background: hasWorkout ? "#0a2200" : isToday ? "#0f1a2e" : "transparent",
                border: isToday ? "1px solid #3b82f6" : hasWorkout ? "1px solid #22c55e44" : "1px solid transparent",
                position:"relative",
                opacity: isFuture ? 0.3 : 1,
              }}>
                <span style={{
                  fontSize:12,
                  fontWeight: hasWorkout || isToday ? 800 : 400,
                  color: hasWorkout ? "#4ade80" : isToday ? "#60a5fa" : dow===0 ? "#ef4444" : dow===6 ? "#3b82f6" : "#888"
                }}>{day}</span>
                {/* Category dots */}
                {catColors.length > 0 && (
                  <div style={{ display:"flex", gap:2, marginTop:2 }}>
                    {catColors.slice(0,3).map(function(c, ci) {
                      return <div key={ci} style={{ width:4, height:4, borderRadius:"50%", background:c }} />;
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Category dot legend */}
      <div style={{ marginTop:10, display:"flex", flexWrap:"wrap", gap:8 }}>
        {Object.entries(CAT_COLOR).map(function(entry) {
          return (
            <div key={entry[0]} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:entry[1] }} />
              <span style={{ fontSize:11, color:"#555" }}>{entry[0]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ════════════════════════════════════════
// 📋 OthersList sub-component for quick-pick
// ════════════════════════════════════════
function OthersList({ others, hasHistory, selectedCat, onSelect }) {
  var [showOthers, setShowOthers] = useState(false);
  var color = CAT_COLOR[selectedCat];
  return (
    <div>
      <button onClick={function() { setShowOthers(function(p) { return !p; }); }}
        style={{ width:"100%", background:"none", border:"none", borderTop: hasHistory ? "1px solid #1e1e1e" : "none", padding:"9px 14px", color:"#444", cursor:"pointer", fontSize:11, textAlign:"left", display:"flex", alignItems:"center", gap:5 }}>
        <span style={{ color:color+"88" }}>{showOthers ? "▲" : "▼"}</span>
        {hasHistory ? "その他 " + others.length + "種目" : selectedCat + "の全種目 (" + others.length + ")"}
      </button>
      {showOthers ? others.map(function(item) {
        var ex = item.ex;
        return (
          <div key={ex.id} onClick={function() { onSelect(ex); }}
            style={{ padding:"9px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:9, borderTop:"1px solid #1a1a1a" }}
            onMouseEnter={function(e) { e.currentTarget.style.background="#1e1e1e"; }}
            onMouseLeave={function(e) { e.currentTarget.style.background="transparent"; }}>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, color:"#888", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{ex.name}</div>
              <div style={{ fontSize:10, color:"#444", marginTop:1 }}>{ex.muscle}</div>
            </div>
            <span style={typeTagStyle(ex.type)}>{ex.type}</span>
          </div>
        );
      }) : null}
    </div>
  );
}

// ════════════════════════════════════════
// 📝 Notes Component
// ════════════════════════════════════════
function ExerciseNotes({ exId, notes, onSave }) {
  var [editing, setEditing] = useState(false);
  var [draft, setDraft] = useState(notes[exId] || "");
  var textareaRef = useRef();

  var saved = notes[exId] || "";

  function handleSave() {
    onSave(exId, draft);
    setEditing(false);
  }

  function handleEdit() {
    setDraft(notes[exId] || "");
    setEditing(true);
    setTimeout(function() { if (textareaRef.current) textareaRef.current.focus(); }, 50);
  }

  return (
    <div style={{ background:"#0f1a0a", border:"1px solid #22c55e22", borderRadius:12, padding:"12px 14px", marginBottom:12 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
        <div style={{ fontSize:11, color:"#4ade80", fontWeight:700 }}>📝 フォームメモ</div>
        {!editing ? (
          <button onClick={handleEdit} style={{ background:"#1a2e1a", border:"1px solid #22c55e44", borderRadius:7, padding:"3px 10px", color:"#4ade80", cursor:"pointer", fontSize:11, fontWeight:700 }}>
            {saved ? "✏️ 編集" : "＋ メモを追加"}
          </button>
        ) : (
          <div style={{ display:"flex", gap:6 }}>
            <button onClick={handleSave} style={{ background:"#14532d", border:"none", borderRadius:7, padding:"3px 10px", color:"#4ade80", cursor:"pointer", fontSize:11, fontWeight:700 }}>保存</button>
            <button onClick={function() { setEditing(false); setDraft(saved); }} style={{ background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:7, padding:"3px 10px", color:"#555", cursor:"pointer", fontSize:11 }}>キャンセル</button>
          </div>
        )}
      </div>

      {editing ? (
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={function(e) { setDraft(e.target.value); }}
          placeholder={"例：\n・肩甲骨をしっかり寄せてから動作開始\n・肘は45度に保つ\n・トップで1秒止める"}
          style={{
            width:"100%", minHeight:100, background:"#0d150d", border:"1px solid #22c55e33",
            borderRadius:8, padding:"10px", color:"#d4e8d4", fontSize:12, outline:"none",
            resize:"vertical", fontFamily:"system-ui,sans-serif", lineHeight:1.6,
            boxSizing:"border-box"
          }}
        />
      ) : saved ? (
        <div style={{ fontSize:12, color:"#86c986", lineHeight:1.7, whiteSpace:"pre-wrap", wordBreak:"break-word" }}>{saved}</div>
      ) : (
        <div style={{ fontSize:12, color:"#2a4a2a", fontStyle:"italic" }}>フォームのポイントやコツを残しておこう</div>
      )}
    </div>
  );
}

// ════════════════════════════════════════
// Main Component
// ════════════════════════════════════════
export default function GymTracker() {
  var [records, setRecords] = useState({});
  var [notes, setNotes] = useState({});
  var [tab, setTab] = useState("record");
  var [query, setQuery] = useState("");
  var [suggestions, setSuggestions] = useState([]);
  var [selectedEx, setSelectedEx] = useState(null);
  var [currentSets, setCurrentSets] = useState([]);
  var [weight, setWeight] = useState("");
  var [reps, setReps] = useState("");
  var [maker, setMaker] = useState("");
  var [grip, setGrip] = useState("");
  var [machineSettings, setMachineSettings] = useState([]);
  var [showTypeMenu, setShowTypeMenu] = useState(false);
  var [listening, setListening] = useState(false);
  var [flash, setFlash] = useState("");
  var [filterType, setFilterType] = useState("すべて");
  var [showAllHistory, setShowAllHistory] = useState(false);
  var [openSessions, setOpenSessions] = useState({});
  var [historyFilter, setHistoryFilter] = useState("日付");
  var [expandedDate, setExpandedDate] = useState(null);
  var [expandedExId, setExpandedExId] = useState(null);
  var [confirmDelete, setConfirmDelete] = useState(null);
  var [showGraph, setShowGraph] = useState(false);
  var [selectedCat, setSelectedCat] = useState(null);
  // レストタイマー
  var [restSeconds, setRestSeconds] = useState(0);
  var [restActive, setRestActive] = useState(false);
  var restIntervalRef = useRef(null);
  var inputRef = useRef();

  useEffect(function() {
    loadData().then(setRecords);
    loadNotes().then(setNotes);
  }, []);

  useEffect(function() {
    var q = query.trim().toLowerCase();
    if (!q) { setSuggestions([]); return; }
    var res = EXERCISES.filter(function(ex) { return ex.name.toLowerCase().indexOf(q) !== -1; });
    if (filterType !== "すべて") res = res.filter(function(ex) { return ex.type === filterType; });
    setSuggestions(res.slice(0, 10));
  }, [query, filterType]);

  useEffect(function() {
    if (restActive) {
      restIntervalRef.current = setInterval(function() {
        setRestSeconds(function(s) { return s + 1; });
      }, 1000);
    } else {
      clearInterval(restIntervalRef.current);
    }
    return function() { clearInterval(restIntervalRef.current); };
  }, [restActive]);

  function selectEx(ex) {
    setSelectedEx(ex); setQuery(ex.name); setSuggestions([]);
    setCurrentSets([]); setWeight(""); setReps(""); setFlash("");
    setShowTypeMenu(false); setShowAllHistory(false); setShowGraph(false);
    setSelectedCat(null);
    setOpenSessions({ latest: true });
    setRestActive(false); setRestSeconds(0);
    if (ex.type === "マシン") {
      var sessions = records[ex.id] || [];
      var last = sessions.length > 0 ? sessions[0] : null;
      setMaker(last ? (last.maker || "") : "");
      setGrip(last ? (last.grip || "") : "");
      setMachineSettings(last && last.machineSettings ? JSON.parse(JSON.stringify(last.machineSettings)) : []);
    } else {
      setMaker(""); setGrip(""); setMachineSettings([]);
    }
  }

  function startVoice() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Chrome推奨"); return; }
    var r = new SR(); r.lang = "ja-JP";
    r.onstart = function() { setListening(true); };
    r.onend = function() { setListening(false); };
    r.onerror = function() { setListening(false); };
    r.onresult = function(e) { setQuery(e.results[0][0].transcript); };
    r.start();
  }

  function getPR(id) {
    var maxW = 0, maxR = 0, maxVol = 0;
    (records[id] || []).forEach(function(s) {
      var vol = calcVol(s.sets);
      if (vol > maxVol) maxVol = vol;
      s.sets.forEach(function(set) {
        if (set.weight > maxW) maxW = set.weight;
        if (set.reps > maxR) maxR = set.reps;
      });
    });
    return { maxW: maxW, maxR: maxR, maxVol: maxVol };
  }

  function addSet() {
    if (!weight || !reps) return;
    setCurrentSets(function(p) { return p.concat([{ weight: parseFloat(weight), reps: parseInt(reps) }]); });
    setReps("");
    setRestSeconds(0);
    setRestActive(true);
    if (inputRef.current) inputRef.current.focus();
  }

  function copyLastSession() {
    var sessions = selectedEx ? (records[selectedEx.id] || []) : [];
    if (!sessions.length) return;
    setCurrentSets(sessions[0].sets.map(function(s) { return { weight: s.weight, reps: s.reps }; }));
    setRestActive(false); setRestSeconds(0);
  }

  function saveSession() {
    if (!selectedEx || !currentSets.length) return;
    var today = new Date().toLocaleDateString("ja-JP");
    var session = { date: today, sets: currentSets, maker: maker, grip: grip, machineSettings: machineSettings };
    var updated = Object.assign({}, records);
    updated[selectedEx.id] = [session].concat(records[selectedEx.id] || []);
    setRecords(updated); saveData(updated);
    setCurrentSets([]);
    setRestActive(false); setRestSeconds(0);
    setFlash("✅ 保存しました！");
    setTimeout(function() { setFlash(""); }, 3000);
  }

  function deleteSession(exId, idx) {
    var updated = Object.assign({}, records);
    updated[exId] = records[exId].filter(function(_, i) { return i !== idx; });
    if (updated[exId].length === 0) delete updated[exId];
    setRecords(updated); saveData(updated); setConfirmDelete(null);
  }

  function toggleOpen(key) {
    setOpenSessions(function(p) { return Object.assign({}, p, { [key]: !p[key] }); });
  }

  function handleSaveNote(exId, text) {
    var updated = Object.assign({}, notes, { [exId]: text });
    setNotes(updated);
    saveNotes(updated);
  }

  var history = selectedEx ? (records[selectedEx.id] || []) : [];
  var pr = selectedEx ? getPR(selectedEx.id) : { maxW: 0, maxR: 0, maxVol: 0 };
  var hasPR = pr.maxW > 0 || pr.maxR > 0;
  var currentVol = calcVol(currentSets);
  var sameMakerSession = maker ? history.find(function(s) { return s.maker === maker; }) : null;
  var sameMakerIdx = sameMakerSession ? history.indexOf(sameMakerSession) : -1;
  var sameMakerIsLatest = sameMakerIdx === 0;
  var catColor = selectedEx ? CAT_COLOR[selectedEx.category] : "#3b82f6";

  var dailyLog = buildDailyLog(records);
  var sortedDates = Object.keys(dailyLog).sort(function(a, b) {
    return new Date(b.replace(/\//g, "-")) - new Date(a.replace(/\//g, "-"));
  });
  var sortedExIds = Object.keys(records).filter(function(id) { return records[id].length > 0; });
  var totalSets = Object.values(records).reduce(function(s, sessions) {
    return s + sessions.reduce(function(s2, sess) { return s2 + sess.sets.length; }, 0);
  }, 0);
  var usedTypes = machineSettings.map(function(s) { return s.type; });
  var availableTypes = MACHINE_SETTING_TYPES.filter(function(t) { return usedTypes.indexOf(t) === -1; });

  function SessionCard(props) {
    var session = props.session, openKey = props.openKey, defaultOpen = props.defaultOpen;
    var label = props.label, labelColor = props.labelColor;
    var isOpen = openSessions[openKey] !== undefined ? openSessions[openKey] : !!defaultOpen;
    var maxW = session.sets.length ? Math.max.apply(null, session.sets.map(function(s) { return s.weight; })) : 0;
    var maxR = session.sets.length ? Math.max.apply(null, session.sets.map(function(s) { return s.reps; })) : 0;
    var vol = calcVol(session.sets);
    var isNewVolPR = pr.maxVol > 0 && vol >= pr.maxVol;
    return (
      <div style={{ marginBottom:8 }}>
        {label ? (
          <div style={{ fontSize:10, color:labelColor, fontWeight:700, marginBottom:4, display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:labelColor, display:"inline-block" }} />{label}
          </div>
        ) : null}
        <div style={{ background:"#111", borderRadius:10, overflow:"hidden", border:"1px solid #1e1e1e" }}>
          <div onClick={function() { toggleOpen(openKey); }} style={{ padding:"9px 12px", cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:11, color:"#555" }}>{session.date}</div>
              {!isOpen ? (
                <div style={{ fontSize:12, color:"#888", marginTop:2, display:"flex", gap:8, flexWrap:"wrap" }}>
                  <span>{session.sets.length + "セット · 最大 " + maxW + "kg × " + maxR + "回"}</span>
                  <span style={{ color: isNewVolPR ? "#4ade80" : "#555" }}>{"Vol " + vol + "kg" + (isNewVolPR ? " ★" : "")}</span>
                </div>
              ) : null}
            </div>
            {session.maker && !isOpen ? <span style={{ fontSize:10, color:"#a855f7", background:"#1a1020", border:"1px solid #a855f733", borderRadius:5, padding:"2px 7px" }}>{session.maker}</span> : null}
            <span style={{ color:"#333", fontSize:12 }}>{isOpen ? "▲" : "▼"}</span>
          </div>
          {isOpen ? (
            <div style={{ padding:"0 12px 10px" }}>
              <MachineChips session={session} />
              <div style={{ fontSize:11, color:"#555", marginTop:6, marginBottom:4 }}>{"📦 ボリューム: " + vol + "kg" + (isNewVolPR ? " ⭐ PR" : "")}</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                {session.sets.map(function(set, j) {
                  var isTop = (pr.maxW > 0 && set.weight >= pr.maxW) || (pr.maxR > 0 && set.reps >= pr.maxR);
                  return (
                    <span key={j} style={{ background:isTop?"#1a1500":"#1c1c1c", border:"1px solid "+(isTop?"#f59e0b88":"#2a2a2a"), borderRadius:7, padding:"5px 11px", fontSize:12, color:isTop?"#f59e0b":"#bbb" }}>
                      {(j+1) + ". " + set.weight + "kg × " + set.reps + "回" + (isTop ? " ★" : "")}
                    </span>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  var tabBtn = function(active) { return { flex:1, background:active?"#1e1e1e":"transparent", border:"none", borderBottom:"2px solid "+(active?"#3b82f6":"transparent"), color:active?"#fff":"#555", padding:"12px 0", cursor:"pointer", fontSize:13, fontWeight:active?700:400 }; };
  var filterBtn = function(active) { return { background:active?"#1e3a5f":"#1a1a1a", border:"1px solid "+(active?"#3b82f6":"#2a2a2a"), color:active?"#93c5fd":"#777", borderRadius:20, padding:"5px 13px", fontSize:12, cursor:"pointer", fontWeight:active?700:400 }; };
  var tagStyle = function(cat) { return { background:CAT_COLOR[cat]+"33", color:CAT_COLOR[cat], border:"1px solid "+CAT_COLOR[cat]+"66", borderRadius:6, padding:"2px 9px", fontSize:11, fontWeight:700 }; };
  var inputStyle = { background:"#1e1e1e", border:"1px solid #2e2e2e", borderRadius:10, padding:"11px 14px", color:"#fff", fontSize:15, outline:"none", width:"100%", boxSizing:"border-box" };
  var cardStyle = { background:"#161616", border:"1px solid #222", borderRadius:14, padding:"14px 16px", marginBottom:12 };

  return (
    <div style={{ minHeight:"100vh", background:"#0d0d0d", color:"#f0f0f0", fontFamily:"system-ui,sans-serif", paddingBottom:80 }}>
      <div style={{ background:"#111", padding:"14px 20px", borderBottom:"1px solid #222", display:"flex", alignItems:"center", gap:10 }}>
        <span style={{ fontSize:20 }}>💪</span>
        <span style={{ fontWeight:800, fontSize:17, letterSpacing:2 }}>GYM TRACKER</span>
        <span style={{ marginLeft:"auto", fontSize:11, color:"#444" }}>{EXERCISES.length + "種目収録"}</span>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", background:"#111", borderBottom:"1px solid #1a1a1a" }}>
        <button style={tabBtn(tab==="record")} onClick={function() { setTab("record"); }}>📝 記録</button>
        <button style={tabBtn(tab==="calendar")} onClick={function() { setTab("calendar"); }}>📅 カレンダー</button>
        <button style={tabBtn(tab==="history")} onClick={function() { setTab("history"); }}>🗂 履歴</button>
      </div>

      <div style={{ padding:"16px", maxWidth:560, margin:"0 auto" }}>

        {/* ═══ CALENDAR TAB ═══ */}
        {tab === "calendar" ? <TrainingCalendar dailyLog={dailyLog} /> : null}

        {/* ═══ RECORD TAB ═══ */}
        {tab === "record" ? (
          <div>
            <div style={{ display:"flex", gap:6, marginBottom:10, flexWrap:"wrap" }}>
              {["すべて","マシン","ダンベル","チューブ"].map(function(t) {
                return <button key={t} onClick={function() { setFilterType(t); }} style={filterBtn(filterType===t)}>{t}</button>;
              })}
            </div>

            {/* ── 部位タグ ── */}
            <div style={{ display:"flex", gap:5, marginBottom:10, flexWrap:"wrap" }}>
              {Object.keys(CAT_COLOR).map(function(cat) {
                var active = selectedCat === cat;
                var color = CAT_COLOR[cat];
                return (
                  <button key={cat} onClick={function() {
                    setSelectedCat(active ? null : cat);
                    setQuery(""); setSuggestions([]);
                  }} style={{
                    background: active ? color + "22" : "#1a1a1a",
                    border: "1px solid " + (active ? color : "#2a2a2a"),
                    color: active ? color : "#666",
                    borderRadius: 20, padding: "5px 12px", fontSize: 12,
                    cursor: "pointer", fontWeight: active ? 800 : 400,
                    transition:"all 0.15s"
                  }}>
                    {cat}
                  </button>
                );
              })}
            </div>

            <div style={{ position:"relative", marginBottom: selectedCat ? 0 : 20 }}>
              <div style={{ display:"flex", gap:8 }}>
                <div style={{ flex:1, position:"relative" }}>
                  <input value={query} onChange={function(e) { setQuery(e.target.value); setSelectedCat(null); }} placeholder="🔍 種目を検索..." style={Object.assign({}, inputStyle, { paddingRight: query ? 36 : 14 })} />
                  {query ? (
                    <button onClick={function() { setQuery(""); setSuggestions([]); setSelectedEx(null); }} style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"#555", cursor:"pointer", fontSize:18, lineHeight:1, padding:0 }}>×</button>
                  ) : null}
                </div>
                <button onClick={startVoice} style={{ background:listening?"#ef4444":"#1e1e1e", border:"1px solid "+(listening?"#ef4444":"#2e2e2e"), borderRadius:10, padding:"11px 15px", cursor:"pointer", fontSize:18, boxShadow:listening?"0 0 14px rgba(239,68,68,0.4)":"none" }}>🎙️</button>
              </div>
              {listening ? <div style={{ textAlign:"center", fontSize:12, color:"#ef4444", marginTop:5 }}>● 聞いています...</div> : null}
              {suggestions.length > 0 ? (
                <div style={{ position:"absolute", top:"calc(100% + 4px)", left:0, right:50, background:"#161616", border:"1px solid #2e2e2e", borderRadius:12, zIndex:200, overflow:"hidden", maxHeight:340, overflowY:"auto" }}>
                  {suggestions.map(function(ex) {
                    return (
                      <div key={ex.id} onClick={function() { selectEx(ex); }} style={{ padding:"10px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:7, borderBottom:"1px solid #1e1e1e" }}
                        onMouseEnter={function(e) { e.currentTarget.style.background="#1e1e1e"; }}
                        onMouseLeave={function(e) { e.currentTarget.style.background="transparent"; }}>
                        <span style={tagStyle(ex.category)}>{ex.category}</span>
                        <span style={typeTagStyle(ex.type)}>{ex.type}</span>
                        <span style={{ fontSize:13, flex:1 }}>{ex.name}</span>
                        <span style={{ fontSize:10, color:"#555" }}>{ex.muscle}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* ── 部位別クイックピック ── */}
            {selectedCat && !query ? (function() {
              var color = CAT_COLOR[selectedCat];
              // exercises in this category, sorted by usage count desc, then by name
              var exInCat = EXERCISES.filter(function(ex) {
                return ex.category === selectedCat && (filterType === "すべて" || ex.type === filterType);
              });
              var withCount = exInCat.map(function(ex) {
                return { ex: ex, count: (records[ex.id] || []).length };
              });
              withCount.sort(function(a, b) { return b.count - a.count; });

              var hasHistory = withCount.some(function(x) { return x.count > 0; });
              var frequent = withCount.filter(function(x) { return x.count > 0; });
              var others = withCount.filter(function(x) { return x.count === 0; });

              return (
                <div style={{ background:"#161616", border:"1px solid " + color + "33", borderRadius:14, overflow:"hidden", marginBottom:20, marginTop:8 }}>
                  <div style={{ padding:"10px 14px 8px", borderBottom:"1px solid #1e1e1e", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ fontSize:12, color:color, fontWeight:800 }}>
                      {selectedCat + "の種目"}
                      {filterType !== "すべて" ? <span style={{ marginLeft:6, fontSize:10, color:"#555", fontWeight:400 }}>{"(" + filterType + ")"}</span> : null}
                    </div>
                    {hasHistory ? <span style={{ fontSize:10, color:"#555" }}>よく使う順</span> : null}
                  </div>

                  {hasHistory ? (
                    <div>
                      {frequent.map(function(item) {
                        var ex = item.ex;
                        var lastSession = (records[ex.id] || [])[0];
                        var lastMaxW = lastSession ? Math.max.apply(null, lastSession.sets.map(function(s) { return s.weight; })) : 0;
                        return (
                          <div key={ex.id} onClick={function() { selectEx(ex); }}
                            style={{ padding:"10px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:9, borderBottom:"1px solid #1a1a1a" }}
                            onMouseEnter={function(e) { e.currentTarget.style.background="#1e1e1e"; }}
                            onMouseLeave={function(e) { e.currentTarget.style.background="transparent"; }}>
                            <div style={{ width:28, height:28, borderRadius:8, background:color+"22", border:"1px solid "+color+"44", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                              <span style={{ fontSize:11, fontWeight:800, color:color }}>{item.count}</span>
                            </div>
                            <div style={{ flex:1, minWidth:0 }}>
                              <div style={{ fontSize:13, fontWeight:600, color:"#e0e0e0", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{ex.name}</div>
                              <div style={{ fontSize:10, color:"#555", marginTop:1 }}>{ex.muscle}</div>
                            </div>
                            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3, flexShrink:0 }}>
                              <span style={typeTagStyle(ex.type)}>{ex.type}</span>
                              {lastMaxW > 0 ? <span style={{ fontSize:10, color:"#f59e0b" }}>{lastMaxW + "kg"}</span> : null}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}

                  {/* Others (未使用) */}
                  {others.length > 0 ? <OthersList others={others} hasHistory={hasHistory} selectedCat={selectedCat} onSelect={selectEx} /> : null}
                </div>
              );
            })() : null}

            {!selectedEx && !selectedCat ? (
              <div style={{ textAlign:"center", paddingTop:40, color:"#333" }}>
                <div style={{ fontSize:52, marginBottom:14 }}>🏋️</div>
                <div style={{ fontSize:15 }}>種目を検索するか、🎙️ で音声入力</div>
              </div>
            ) : null}
            {selectedEx ? (
              <div>
                {/* Exercise title */}
                <div style={cardStyle}>
                  <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6, flexWrap:"wrap" }}>
                    <span style={tagStyle(selectedEx.category)}>{selectedEx.category}</span>
                    <span style={typeTagStyle(selectedEx.type)}>{selectedEx.type}</span>
                    <span style={{ fontSize:11, color:"#666" }}>{selectedEx.muscle}</span>
                  </div>
                  <div style={{ fontSize:19, fontWeight:800 }}>{selectedEx.name}</div>
                </div>

                {/* ── Notes ── */}
                <ExerciseNotes exId={selectedEx.id} notes={notes} onSave={handleSaveNote} />

                {/* PR */}
                {hasPR ? (
                  <div style={{ background:"#0e0e00", border:"1px solid #f59e0b55", borderRadius:14, padding:"14px 16px", marginBottom:12 }}>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                      <div style={{ fontSize:11, color:"#f59e0b", fontWeight:700 }}>🏆 現在のPR</div>
                      {/* Graph toggle */}
                      {history.length >= 2 ? (
                        <button onClick={function() { setShowGraph(function(p) { return !p; }); }}
                          style={{ background: showGraph ? "#1a2200" : "#1a1a1a", border:"1px solid " + (showGraph ? catColor : "#2a2a2a"), borderRadius:8, padding:"3px 10px", color: showGraph ? catColor : "#555", cursor:"pointer", fontSize:11, fontWeight:700 }}>
                          {showGraph ? "▲ グラフを閉じる" : "📈 進捗グラフ"}
                        </button>
                      ) : null}
                    </div>

                    {/* Progress Graph */}
                    {showGraph ? (
                      <div style={{ marginBottom:14 }}>
                        <ProgressGraph sessions={history} catColor={catColor} />
                      </div>
                    ) : null}

                    <div style={{ display:"flex", alignItems:"center", marginBottom:10 }}>
                      <div style={{ flex:1, textAlign:"center" }}>
                        <div style={{ fontSize:26, fontWeight:900, color:"#f59e0b" }}>{pr.maxW}<span style={{ fontSize:12, fontWeight:400 }}>kg</span></div>
                        <div style={{ fontSize:11, color:"#888" }}>最大重量</div>
                      </div>
                      <div style={{ width:1, background:"#2a2a1a", height:36 }} />
                      <div style={{ flex:1, textAlign:"center" }}>
                        <div style={{ fontSize:26, fontWeight:900, color:"#f59e0b" }}>{pr.maxR}<span style={{ fontSize:12, fontWeight:400 }}>回</span></div>
                        <div style={{ fontSize:11, color:"#888" }}>最大回数</div>
                      </div>
                      <div style={{ width:1, background:"#2a2a1a", height:36 }} />
                      <div style={{ flex:1, textAlign:"center" }}>
                        <div style={{ fontSize:20, fontWeight:900, color:"#f59e0b" }}>{pr.maxVol}<span style={{ fontSize:11, fontWeight:400 }}>kg</span></div>
                        <div style={{ fontSize:11, color:"#888" }}>最大Vol</div>
                      </div>
                      <div style={{ width:1, background:"#2a2a1a", height:36 }} />
                      <div style={{ flex:1.1, textAlign:"center" }}>
                        <div style={{ fontSize:11, color:"#4ade80", fontWeight:700 }}>↑ 次の目標</div>
                        <div style={{ fontSize:12, color:"#4ade80", marginTop:2 }}>{(pr.maxW+2.5).toFixed(1) + "kg"}</div>
                        <div style={{ fontSize:11, color:"#4ade80" }}>{(pr.maxR+1) + "回"}</div>
                      </div>
                    </div>
                    {currentSets.length > 0 && pr.maxVol > 0 ? (
                      <div style={{ background:"#1a1500", borderRadius:8, padding:"8px 12px" }}>
                        <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, marginBottom:5 }}>
                          <span style={{ color:"#888" }}>今日のボリューム</span>
                          <span style={{ color: currentVol >= pr.maxVol ? "#4ade80" : "#f59e0b", fontWeight:700 }}>{currentVol + "kg / " + pr.maxVol + "kg"}</span>
                        </div>
                        <div style={{ background:"#2a2a1a", borderRadius:4, height:6, overflow:"hidden" }}>
                          <div style={{ width: Math.min(100, Math.round(currentVol / pr.maxVol * 100)) + "%", background: currentVol >= pr.maxVol ? "#4ade80" : "#f59e0b", height:"100%", borderRadius:4, transition:"width 0.3s" }} />
                        </div>
                        {currentVol >= pr.maxVol ? <div style={{ fontSize:11, color:"#4ade80", marginTop:4, textAlign:"center" }}>🎉 ボリュームPR達成！</div> : null}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {/* Past records */}
                {history.length > 0 ? (
                  <div style={cardStyle}>
                    <div style={{ fontSize:11, color:"#666", fontWeight:700, marginBottom:10 }}>
                      {"📅 過去の記録 "}
                      <span style={{ color:"#3b82f6", fontWeight:400 }}>{history.length + "回"}</span>
                    </div>
                    <SessionCard session={history[0]} openKey="latest" defaultOpen={true}
                      label={maker ? "直近の記録（全メーカー）" : null} labelColor="#888" />

                    {maker !== "" ? (
                      <div style={{ borderTop:"1px solid #1a1a1a", paddingTop:10, marginTop:2 }}>
                        <div style={{ fontSize:10, color:"#a855f7", fontWeight:700, marginBottom:8, display:"flex", alignItems:"center", gap:5 }}>
                          <span style={{ width:6, height:6, borderRadius:"50%", background:"#a855f7", display:"inline-block" }} />
                          {maker + " での直近の記録"}
                        </div>
                        {sameMakerIsLatest ? (
                          <div style={{ fontSize:12, color:"#a855f7", padding:"4px 4px 0" }}>{"✓ 直近の記録はすでに " + maker + " のものです"}</div>
                        ) : sameMakerSession ? (
                          <SessionCard session={sameMakerSession} openKey="sameMaker" defaultOpen={false} label={null} labelColor="#a855f7" />
                        ) : (
                          <div style={{ fontSize:12, color:"#444", padding:"10px", textAlign:"center", background:"#111", borderRadius:10, border:"1px solid #1e1e1e" }}>{"🏭 " + maker + " での記録はまだありません"}</div>
                        )}
                      </div>
                    ) : null}

                    {history.length > 1 ? (
                      <button onClick={function() { setShowAllHistory(function(p) { return !p; }); }}
                        style={{ marginTop:10, width:"100%", background:"none", border:"1px solid #2a2a2a", borderRadius:8, padding:"8px", color:"#555", cursor:"pointer", fontSize:12 }}>
                        {showAllHistory ? "▲ 折りたたむ" : "▼ 過去" + (history.length-1) + "回分をもっと見る"}
                      </button>
                    ) : null}
                    {showAllHistory ? history.slice(1).map(function(session, i) {
                      return <SessionCard key={i+1} session={session} openKey={"hist_"+(i+1)} defaultOpen={false} label={null} labelColor="#666" />;
                    }) : null}
                  </div>
                ) : null}

                {/* Current session */}
                <div style={cardStyle}>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                    <div style={{ fontSize:11, color:"#666", fontWeight:700 }}>
                      {"✏️ 今日の記録 "}
                      {currentSets.length > 0 ? <span style={{ color:"#3b82f6" }}>{currentSets.length + "セット"}</span> : null}
                      {currentSets.length > 0 ? <span style={{ color:"#888", marginLeft:6 }}>{"Vol " + currentVol + "kg"}</span> : null}
                    </div>
                    {history.length > 0 ? (
                      <button onClick={copyLastSession}
                        style={{ background:"#1a1a2e", border:"1px solid #3b82f644", borderRadius:8, padding:"4px 10px", color:"#60a5fa", cursor:"pointer", fontSize:11, fontWeight:700 }}>
                        📋 前回をコピー
                      </button>
                    ) : null}
                  </div>

                  {/* Rest timer */}
                  {restActive ? (
                    <div style={{ background:"#0f1a0f", border:"1px solid #22c55e44", borderRadius:10, padding:"8px 14px", marginBottom:12, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      <div>
                        <div style={{ fontSize:10, color:"#4ade80", fontWeight:700 }}>⏱ レスト</div>
                        <div style={{ fontSize:22, fontWeight:900, color:"#4ade80", letterSpacing:1 }}>{fmtTime(restSeconds)}</div>
                      </div>
                      <button onClick={function() { setRestActive(false); setRestSeconds(0); }}
                        style={{ background:"#1a2a1a", border:"1px solid #22c55e44", borderRadius:8, padding:"6px 12px", color:"#4ade80", cursor:"pointer", fontSize:12 }}>
                        リセット
                      </button>
                    </div>
                  ) : null}

                  {/* Machine settings */}
                  {selectedEx.type === "マシン" ? (
                    <div style={{ background:"#0f0f0f", border:"1px solid #1e1e1e", borderRadius:12, padding:"12px 14px", marginBottom:14 }}>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                        <div style={{ fontSize:11, color:"#666", fontWeight:700 }}>
                          {"⚙️ マシン設定"}
                          {history.length > 0 && (maker || machineSettings.length > 0) ? <span style={{ marginLeft:8, color:"#3b82f6", fontWeight:400, fontSize:10 }}>前回から引き継ぎ済み</span> : null}
                        </div>
                        {availableTypes.length > 0 ? (
                          <div style={{ position:"relative" }}>
                            <button onClick={function() { setShowTypeMenu(function(p) { return !p; }); }} style={{ background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:8, padding:"4px 10px", color:"#888", cursor:"pointer", fontSize:12 }}>＋ 追加</button>
                            {showTypeMenu ? (
                              <div style={{ position:"absolute", right:0, top:"calc(100% + 4px)", background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:10, zIndex:300, overflow:"hidden", minWidth:160 }}>
                                {availableTypes.map(function(t) {
                                  return <div key={t} onClick={function() { setMachineSettings(function(p) { return p.concat([{type:t,value:null}]); }); setShowTypeMenu(false); }} style={{ padding:"9px 14px", cursor:"pointer", fontSize:13, borderBottom:"1px solid #222", color:"#ccc" }} onMouseEnter={function(e) { e.currentTarget.style.background="#222"; }} onMouseLeave={function(e) { e.currentTarget.style.background="transparent"; }}>{t}</div>;
                                })}
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>

                      <div style={{ marginBottom:14 }}>
                        <div style={{ fontSize:12, color:"#aaa", fontWeight:600, marginBottom:7 }}>🏭 メーカー</div>
                        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                          {MAKERS.map(function(m) {
                            var active = maker === m;
                            return <button key={m} onClick={function() { setMaker(active ? "" : m); }} style={{ background:active?"#2d1f4e":"#1a1a1a", border:"1px solid "+(active?"#a855f7":"#2a2a2a"), borderRadius:8, padding:"6px 12px", color:active?"#c084fc":"#666", fontSize:12, cursor:"pointer", fontWeight:active?700:400 }}>{m}</button>;
                          })}
                        </div>
                      </div>

                      {machineSettings.length === 0 ? <div style={{ fontSize:12, color:"#333", marginBottom:14 }}>「＋ 追加」から調整項目を追加</div> : null}
                      {machineSettings.map(function(setting) {
                        return (
                          <div key={setting.type} style={{ marginBottom:12 }}>
                            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                              <span style={{ fontSize:12, color:"#aaa", fontWeight:600 }}>{setting.type}</span>
                              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                                <span style={{ fontSize:16, fontWeight:900, color:setting.value?"#f59e0b":"#333", minWidth:20, textAlign:"center" }}>{setting.value || "—"}</span>
                                <button onClick={function() { setMachineSettings(function(p) { return p.filter(function(s) { return s.type !== setting.type; }); }); }} style={{ background:"none", border:"none", color:"#333", cursor:"pointer", fontSize:16 }}>×</button>
                              </div>
                            </div>
                            <ValuePicker value={setting.value} onChange={function(v) { setMachineSettings(function(p) { return p.map(function(s) { return s.type === setting.type ? Object.assign({}, s, {value:v}) : s; }); }); }} />
                          </div>
                        );
                      })}

                      <div style={{ marginTop: machineSettings.length > 0 ? 14 : 0 }}>
                        <div style={{ fontSize:12, color:"#aaa", fontWeight:600, marginBottom:7 }}>✋ グリップ</div>
                        <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                          {GRIPS.map(function(g) {
                            var active = grip === g.id;
                            return <button key={g.id} onClick={function() { setGrip(active ? "" : g.id); }} style={{ background:active?"#0f1a2e":"#1a1a1a", border:"1px solid "+(active?"#3b82f6":"#2a2a2a"), borderRadius:8, padding:"8px 12px", color:active?"#60a5fa":"#666", fontSize:12, cursor:"pointer", textAlign:"left", display:"flex", alignItems:"center", justifyContent:"space-between" }}><span style={{ fontWeight:active?700:400 }}>{g.label}</span><span style={{ fontSize:11, color:active?"#3b82f6":"#444" }}>{g.sub}</span></button>;
                          })}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {currentSets.map(function(set, i) {
                    var isNewPR = (pr.maxW > 0 && set.weight > pr.maxW) || (pr.maxR > 0 && set.reps > pr.maxR);
                    return (
                      <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
                        <span style={{ fontSize:12, color:"#555", width:24, textAlign:"right" }}>{"#"+(i+1)}</span>
                        <div style={{ flex:1, background:isNewPR?"#0d1a00":"#1c1c1c", border:"1px solid "+(isNewPR?"#4ade80":"#2a2a2a"), borderRadius:8, padding:"8px 12px", fontSize:13, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                          <span>{set.weight + "kg × " + set.reps + "回"}</span>
                          {isNewPR ? <span style={{ fontSize:11, color:"#4ade80", fontWeight:700 }}>🎉 NEW PR!</span> : null}
                        </div>
                        <button onClick={function() { setCurrentSets(function(p) { return p.filter(function(_, j) { return j !== i; }); }); }} style={{ background:"none", border:"none", color:"#444", cursor:"pointer", fontSize:18 }}>×</button>
                      </div>
                    );
                  })}

                  <div style={{ display:"flex", gap:8, marginTop:10, alignItems:"flex-end" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:10, color:"#666", marginBottom:4 }}>重量 (kg)</div>
                      <input type="number" value={weight} onChange={function(e) { setWeight(e.target.value); }} placeholder="60" step="0.5" style={Object.assign({}, inputStyle, { textAlign:"center" })} />
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:10, color:"#666", marginBottom:4 }}>回数</div>
                      <input ref={inputRef} type="number" value={reps} onChange={function(e) { setReps(e.target.value); }} onKeyDown={function(e) { if (e.key === "Enter") addSet(); }} placeholder="10" style={Object.assign({}, inputStyle, { textAlign:"center" })} />
                    </div>
                    <button onClick={addSet} disabled={!weight || !reps} style={{ background:(!weight||!reps)?"#222":"#3b82f6", border:"none", borderRadius:10, padding:"11px 14px", color:(!weight||!reps)?"#555":"#fff", cursor:(!weight||!reps)?"default":"pointer", fontWeight:700, fontSize:14 }}>+ セット</button>
                  </div>
                </div>

                {currentSets.length > 0 ? (
                  <button onClick={saveSession} style={{ width:"100%", background:flash?"#166534":"#16a34a", border:"none", borderRadius:14, padding:"15px", color:"#fff", cursor:"pointer", fontSize:16, fontWeight:800, marginTop:4 }}>
                    {flash || ("💾 " + currentSets.length + "セットを保存する")}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ═══ HISTORY TAB ═══ */}
        {tab === "history" ? (
          <div>
            <div style={{ display:"flex", gap:10, marginBottom:16 }}>
              {[{ label:"トレーニング日数", value:sortedDates.length, unit:"日" },{ label:"総セット数", value:totalSets, unit:"セット" },{ label:"種目数", value:sortedExIds.length, unit:"種目" }].map(function(item) {
                return (
                  <div key={item.label} style={{ flex:1, background:"#161616", border:"1px solid #222", borderRadius:12, padding:"12px 8px", textAlign:"center" }}>
                    <div style={{ fontSize:22, fontWeight:900, color:"#3b82f6" }}>{item.value}<span style={{ fontSize:12, fontWeight:400, color:"#555" }}>{item.unit}</span></div>
                    <div style={{ fontSize:10, color:"#555", marginTop:2 }}>{item.label}</div>
                  </div>
                );
              })}
            </div>

            {sortedDates.length === 0 ? (
              <div style={{ textAlign:"center", paddingTop:60, color:"#333" }}>
                <div style={{ fontSize:48, marginBottom:12 }}>📭</div>
                <div>まだ記録がありません</div>
              </div>
            ) : (
              <div>
                <button onClick={function() {
                  var rows = [["日付","種目名","カテゴリ","器具","ターゲット筋","メーカー","グリップ","セット番号","重量(kg)","回数","ボリューム(kg)"].concat(MACHINE_SETTING_TYPES)];
                  sortedDates.forEach(function(date) {
                    dailyLog[date].forEach(function(entry) {
                      var ex = exMap[entry.exId]; if (!ex) return;
                      var msMap = {};
                      (entry.machineSettings || []).forEach(function(s) { msMap[s.type] = s.value || ""; });
                      var gripLabel = entry.grip ? ((GRIPS.find(function(g) { return g.id === entry.grip; }) || {}).label || "") : "";
                      var vol = calcVol(entry.sets);
                      entry.sets.forEach(function(set, j) {
                        rows.push([date, ex.name, ex.category, ex.type, ex.muscle, entry.maker || "", gripLabel, j+1, set.weight, set.reps, j === entry.sets.length-1 ? vol : ""].concat(MACHINE_SETTING_TYPES.map(function(t) { return msMap[t] || ""; })));
                      });
                    });
                  });
                  var csv = rows.map(function(r) { return r.map(function(v) { return '"' + v + '"'; }).join(","); }).join("\n");
                  var blob = new Blob(["\uFEFF" + csv], { type:"text/csv;charset=utf-8;" });
                  var url = URL.createObjectURL(blob);
                  var a = document.createElement("a"); a.href = url; a.download = "gym_log_" + new Date().toLocaleDateString("ja-JP").replace(/\//g, "-") + ".csv"; a.click(); URL.revokeObjectURL(url);
                }} style={{ width:"100%", background:"#1a2a1a", border:"1px solid #2a4a2a", borderRadius:12, padding:"12px", color:"#4ade80", cursor:"pointer", fontSize:14, fontWeight:700, marginBottom:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                  ⬇️ CSVでダウンロード
                </button>

                <div style={{ display:"flex", background:"#1a1a1a", borderRadius:10, padding:3, marginBottom:14 }}>
                  {["日付","種目"].map(function(f) {
                    var active = historyFilter === f;
                    return <button key={f} onClick={function() { setHistoryFilter(f); }} style={{ flex:1, background:active?"#2a2a2a":"transparent", border:"none", color:active?"#fff":"#555", borderRadius:8, padding:"8px", fontSize:13, cursor:"pointer", fontWeight:active?700:400 }}>{f === "日付" ? "📅 日付別" : "🏋️ 種目別"}</button>;
                  })}
                </div>

                {historyFilter === "日付" ? sortedDates.map(function(date) {
                  var isOpen = expandedDate === date;
                  var entries = dailyLog[date];
                  var totalSetCount = entries.reduce(function(s, e) { return s + e.sets.length; }, 0);
                  var cats = [];
                  entries.forEach(function(e) { var cat = exMap[e.exId] && exMap[e.exId].category; if (cat && cats.indexOf(cat) === -1) cats.push(cat); });
                  return (
                    <div key={date} style={{ background:"#161616", border:"1px solid #222", borderRadius:14, marginBottom:12, overflow:"hidden" }}>
                      <div onClick={function() { setExpandedDate(isOpen ? null : date); }} style={{ padding:"13px 16px", cursor:"pointer" }}>
                        <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
                          <div style={{ flex:1 }}>
                            <div style={{ fontWeight:700, fontSize:14 }}>{date}</div>
                            <div style={{ fontSize:11, color:"#555", marginTop:2 }}>{entries.length + "種目 · " + totalSetCount + "セット"}</div>
                            <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:7 }}>
                              {entries.map(function(e) {
                                var ex = exMap[e.exId]; if (!ex) return null;
                                return <span key={e.exId} style={{ background:CAT_COLOR[ex.category]+"22", border:"1px solid "+CAT_COLOR[ex.category]+"44", color:CAT_COLOR[ex.category], borderRadius:6, padding:"2px 8px", fontSize:11 }}>{ex.name}</span>;
                              })}
                            </div>
                          </div>
                          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4, flexShrink:0 }}>
                            <span style={{ color:"#444", fontSize:14 }}>{isOpen ? "▲" : "▼"}</span>
                            <div style={{ display:"flex", gap:4, flexWrap:"wrap", justifyContent:"flex-end" }}>
                              {cats.map(function(cat) { return <span key={cat} style={tagStyle(cat)}>{cat}</span>; })}
                            </div>
                          </div>
                        </div>
                      </div>
                      {isOpen ? (
                        <div style={{ borderTop:"1px solid #1e1e1e" }}>
                          {entries.map(function(entry, i) {
                            var ex = exMap[entry.exId]; if (!ex) return null;
                            var p = getPR(entry.exId);
                            var vol = calcVol(entry.sets);
                            return (
                              <div key={i} style={{ padding:"12px 16px", borderBottom:i < entries.length-1 ? "1px solid #1a1a1a" : "none" }}>
                                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                                  <span style={tagStyle(ex.category)}>{ex.category}</span>
                                  <span style={typeTagStyle(ex.type)}>{ex.type}</span>
                                  <span style={{ fontSize:13, fontWeight:600 }}>{ex.name}</span>
                                  <span style={{ fontSize:11, color:"#555", marginLeft:"auto" }}>{"Vol " + vol + "kg"}</span>
                                </div>
                                <MachineChips session={entry} />
                                <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginTop:6 }}>
                                  {entry.sets.map(function(set, j) {
                                    var isTop = (p.maxW > 0 && set.weight >= p.maxW) || (p.maxR > 0 && set.reps >= p.maxR);
                                    return <span key={j} style={{ background:isTop?"#1a1500":"#1c1c1c", border:"1px solid "+(isTop?"#f59e0b88":"#2a2a2a"), borderRadius:7, padding:"4px 10px", fontSize:12, color:isTop?"#f59e0b":"#bbb" }}>{(j+1)+". "+set.weight+"kg × "+set.reps+"回"+(isTop?" ★":"")}</span>;
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                }) : null}

                {historyFilter === "種目" ? sortedExIds.map(function(exId) {
                  var ex = exMap[exId]; if (!ex) return null;
                  var sessions = records[exId] || [];
                  var p = getPR(exId);
                  var isOpen = expandedExId === exId;
                  return (
                    <div key={exId} style={{ background:"#161616", border:"1px solid #222", borderRadius:14, marginBottom:12, overflow:"hidden" }}>
                      <div onClick={function() { setExpandedExId(isOpen ? null : exId); }} style={{ padding:"13px 16px", display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex", gap:5, marginBottom:4 }}>
                            <span style={tagStyle(ex.category)}>{ex.category}</span>
                            <span style={typeTagStyle(ex.type)}>{ex.type}</span>
                          </div>
                          <div style={{ fontWeight:700, fontSize:13 }}>{ex.name}</div>
                          <div style={{ fontSize:11, color:"#555", marginTop:2 }}>{sessions.length + "回実施"}</div>
                        </div>
                        <div style={{ textAlign:"right" }}>
                          {p.maxW > 0 ? <div style={{ fontSize:16, fontWeight:800, color:"#f59e0b" }}>{p.maxW + "kg"}</div> : null}
                          {p.maxVol > 0 ? <div style={{ fontSize:11, color:"#555" }}>{"Vol " + p.maxVol}</div> : null}
                        </div>
                        <span style={{ color:"#444", fontSize:14, marginLeft:4 }}>{isOpen ? "▲" : "▼"}</span>
                      </div>
                      {isOpen ? (
                        <div style={{ borderTop:"1px solid #1e1e1e" }}>
                          {/* Inline graph in history */}
                          {sessions.length >= 2 ? (
                            <div style={{ padding:"12px 16px", borderBottom:"1px solid #1a1a1a" }}>
                              <div style={{ fontSize:11, color:CAT_COLOR[ex.category], fontWeight:700, marginBottom:8 }}>📈 進捗グラフ</div>
                              <ProgressGraph sessions={sessions} catColor={CAT_COLOR[ex.category]} />
                            </div>
                          ) : null}
                          {sessions.map(function(session, i) {
                            var vol = calcVol(session.sets);
                            return (
                              <div key={i} style={{ padding:"10px 16px", borderBottom:i < sessions.length-1 ? "1px solid #1a1a1a" : "none" }}>
                                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:5 }}>
                                  <div style={{ fontSize:11, color:"#555" }}>{session.date}</div>
                                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                                    <span style={{ fontSize:11, color:"#555" }}>{"Vol " + vol + "kg"}</span>
                                    {confirmDelete && confirmDelete.exId === exId && confirmDelete.index === i ? (
                                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                                        <span style={{ fontSize:11, color:"#f87171" }}>本当に削除？</span>
                                        <button onClick={function() { deleteSession(exId, i); }} style={{ background:"#7f1d1d", border:"none", borderRadius:6, padding:"3px 10px", color:"#fca5a5", cursor:"pointer", fontSize:11, fontWeight:700 }}>削除</button>
                                        <button onClick={function() { setConfirmDelete(null); }} style={{ background:"#1e1e1e", border:"1px solid #2a2a2a", borderRadius:6, padding:"3px 10px", color:"#555", cursor:"pointer", fontSize:11 }}>キャンセル</button>
                                      </div>
                                    ) : (
                                      <button onClick={function() { setConfirmDelete({ exId: exId, index: i }); }} style={{ background:"none", border:"1px solid #2a2a2a", borderRadius:6, padding:"2px 8px", color:"#555", cursor:"pointer", fontSize:11 }}>🗑 削除</button>
                                    )}
                                  </div>
                                </div>
                                <MachineChips session={session} />
                                <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginTop:6 }}>
                                  {session.sets.map(function(set, j) {
                                    var isTop = (p.maxW > 0 && set.weight >= p.maxW) || (p.maxR > 0 && set.reps >= p.maxR);
                                    return <span key={j} style={{ background:isTop?"#1a1500":"#1c1c1c", border:"1px solid "+(isTop?"#f59e0b88":"#2a2a2a"), borderRadius:7, padding:"4px 10px", fontSize:12, color:isTop?"#f59e0b":"#bbb" }}>{(j+1)+". "+set.weight+"kg × "+set.reps+"回"+(isTop?" ★":"")}</span>;
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                }) : null}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
