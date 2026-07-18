"use client";

import { useMemo, useState } from "react";

type TravelMode = "home" | "office";

type Route = {
  id: string;
  name: string;
  shortName: string;
  total: number;
  walk: number;
  distance: string;
  freshness: number;
  arrival: string;
  summary: string;
  caption: string;
  stops: { time: string; place: string }[];
  segments: { label: string; kind: "walk" | "rail" | "rail-alt" }[];
  mapClass: string;
};

const HOME = {
  name: "吉祥寺・井の頭公園側",
  shortName: "吉祥寺",
  coordinates: "35.6986, 139.5766",
};

const OFFICE = {
  name: "虎ノ門ヒルズ",
  shortName: "虎ノ門ヒルズ",
  coordinates: "35.6664, 139.7494",
};

const routesByMode: Record<TravelMode, Route[]> = {
  home: [
    {
      id: "a",
      name: "銀座まで夕暮れウォーク",
      shortName: "銀座ウォーク",
      total: 57,
      walk: 26,
      distance: "1.9 km",
      freshness: 88,
      arrival: "19:07",
      summary: "虎ノ門ヒルズ → 銀座 → 新宿 → 吉祥寺",
      caption: "外堀通りを北へ。日比谷公園沿いの夜景を通るルートです。",
      stops: [
        { time: "18:10", place: "虎ノ門" },
        { time: "18:36", place: "銀座" },
        { time: "18:54", place: "新宿" },
        { time: "19:07", place: "吉祥寺" },
      ],
      segments: [
        { label: "徒歩 26分", kind: "walk" },
        { label: "丸ノ内線 18分", kind: "rail" },
        { label: "中央線 13分", kind: "rail-alt" },
      ],
      mapClass: "map-a",
    },
    {
      id: "b",
      name: "新橋から、西荻窪で降りる",
      shortName: "西荻窪で降りる",
      total: 63,
      walk: 31,
      distance: "2.4 km",
      freshness: 94,
      arrival: "19:13",
      summary: "虎ノ門ヒルズ → 新橋 → 新宿 → 西荻窪 → 自宅",
      caption: "新橋まで歩き、西荻窪から住宅街を一駅ぶん歩きます。",
      stops: [
        { time: "18:10", place: "虎ノ門" },
        { time: "18:27", place: "新橋" },
        { time: "18:48", place: "新宿" },
        { time: "19:13", place: "西荻窪" },
      ],
      segments: [
        { label: "徒歩 17分", kind: "walk" },
        { label: "山手線 21分", kind: "rail" },
        { label: "総武線＋徒歩 25分", kind: "rail-alt" },
      ],
      mapClass: "map-b",
    },
    {
      id: "c",
      name: "中目黒から井の頭線へ",
      shortName: "中目黒ナイトウォーク",
      total: 70,
      walk: 28,
      distance: "2.2 km",
      freshness: 98,
      arrival: "19:20",
      summary: "虎ノ門ヒルズ → 中目黒 ⇢ 渋谷 → 吉祥寺",
      caption: "日比谷線のあと、中目黒から渋谷まで夜の街を歩きます。",
      stops: [
        { time: "18:10", place: "虎ノ門" },
        { time: "18:28", place: "中目黒" },
        { time: "18:56", place: "渋谷" },
        { time: "19:20", place: "吉祥寺" },
      ],
      segments: [
        { label: "日比谷線 18分", kind: "rail" },
        { label: "徒歩 28分", kind: "walk" },
        { label: "井の頭線 24分", kind: "rail-alt" },
      ],
      mapClass: "map-c",
    },
  ],
  office: [
    {
      id: "d",
      name: "西荻窪から朝の中央線",
      shortName: "西荻窪モーニング",
      total: 62,
      walk: 24,
      distance: "1.8 km",
      freshness: 91,
      arrival: "09:42",
      summary: "自宅 → 西荻窪 → 代々木 → 新橋 → 虎ノ門",
      caption: "住宅街を西荻窪へ。混みやすい吉祥寺駅をあえて外します。",
      stops: [
        { time: "08:40", place: "自宅" },
        { time: "09:02", place: "西荻窪" },
        { time: "09:24", place: "代々木" },
        { time: "09:42", place: "虎ノ門" },
      ],
      segments: [
        { label: "徒歩 22分", kind: "walk" },
        { label: "総武線 22分", kind: "rail-alt" },
        { label: "山手線＋徒歩 18分", kind: "rail" },
      ],
      mapClass: "map-b",
    },
    {
      id: "e",
      name: "銀座からオフィスまで歩く",
      shortName: "銀座から歩く",
      total: 55,
      walk: 20,
      distance: "1.5 km",
      freshness: 84,
      arrival: "09:35",
      summary: "吉祥寺 → 新宿 → 銀座 → 虎ノ門ヒルズ",
      caption: "中央線と丸ノ内線を乗り継ぎ、銀座から仕事モードへ歩きます。",
      stops: [
        { time: "08:40", place: "吉祥寺" },
        { time: "08:56", place: "新宿" },
        { time: "09:15", place: "銀座" },
        { time: "09:35", place: "虎ノ門" },
      ],
      segments: [
        { label: "中央線 16分", kind: "rail-alt" },
        { label: "丸ノ内線 19分", kind: "rail" },
        { label: "徒歩 20分", kind: "walk" },
      ],
      mapClass: "map-a",
    },
    {
      id: "f",
      name: "渋谷から中目黒をつなぐ",
      shortName: "渋谷・中目黒ウォーク",
      total: 68,
      walk: 30,
      distance: "2.3 km",
      freshness: 99,
      arrival: "09:48",
      summary: "吉祥寺 → 渋谷 ⇢ 中目黒 → 虎ノ門ヒルズ",
      caption: "井の頭線で渋谷へ。川沿いを中目黒まで歩く朝のルートです。",
      stops: [
        { time: "08:40", place: "吉祥寺" },
        { time: "09:04", place: "渋谷" },
        { time: "09:34", place: "中目黒" },
        { time: "09:48", place: "虎ノ門" },
      ],
      segments: [
        { label: "井の頭線 24分", kind: "rail-alt" },
        { label: "徒歩 30分", kind: "walk" },
        { label: "日比谷線 14分", kind: "rail" },
      ],
      mapClass: "map-c",
    },
  ],
};

const stations = [
  ["吉祥寺", "kichi", "home"],
  ["西荻窪", "nishi", ""],
  ["荻窪", "ogikubo", ""],
  ["新宿", "shinjuku", "major"],
  ["四ツ谷", "yotsuya", ""],
  ["銀座", "ginza", "major"],
  ["新橋", "shimbashi", ""],
  ["渋谷", "shibuya", "major"],
  ["恵比寿", "ebisu", ""],
  ["中目黒", "nakame", ""],
  ["虎ノ門ヒルズ", "office", "office"],
];

function timeWithOffset(time: string, offset: number) {
  const [hours, minutes] = time.split(":").map(Number);
  const total = (hours * 60 + minutes + offset + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export default function Home() {
  const [mode, setMode] = useState<TravelMode>("home");
  const [departure, setDeparture] = useState("18:10");
  const [walkTarget, setWalkTarget] = useState(25);
  const [selectedId, setSelectedId] = useState("a");
  const [avoidRecent, setAvoidRecent] = useState(true);
  const [view, setView] = useState<"rail" | "city">("rail");
  const [rotation, setRotation] = useState(0);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const routes = useMemo(() => {
    const source = [...routesByMode[mode]].sort(
      (a, b) => Math.abs(a.walk - walkTarget) - Math.abs(b.walk - walkTarget),
    );
    return source.map((_, index) => source[(index + rotation) % source.length]);
  }, [mode, rotation, walkTarget]);

  const selected =
    routesByMode[mode].find((route) => route.id === selectedId) ?? routes[0];

  const switchMode = (nextMode: TravelMode) => {
    setMode(nextMode);
    setDeparture(nextMode === "home" ? "18:10" : "08:40");
    setSelectedId(routesByMode[nextMode][0].id);
    setRotation(0);
    setConfirmedId(null);
  };

  const changeWalkTarget = (target: number) => {
    setWalkTarget(target);
    const closest = [...routesByMode[mode]].sort(
      (a, b) => Math.abs(a.walk - target) - Math.abs(b.walk - target),
    )[0];
    setSelectedId(closest.id);
    setConfirmedId(null);
  };

  const shuffle = () => {
    const nextRotation = (rotation + 1) % routes.length;
    const nextRoutes = [...routesByMode[mode]].sort(
      (a, b) => Math.abs(a.walk - walkTarget) - Math.abs(b.walk - walkTarget),
    );
    setRotation(nextRotation);
    setSelectedId(nextRoutes[nextRotation].id);
    setConfirmedId(null);
  };

  const offset = departure === (mode === "home" ? "18:10" : "08:40")
    ? 0
    : (() => {
        const base = mode === "home" ? "18:10" : "08:40";
        const [bh, bm] = base.split(":").map(Number);
        const [dh, dm] = departure.split(":").map(Number);
        return dh * 60 + dm - (bh * 60 + bm);
      })();

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand" aria-label="YORIMICHI ホーム">
          <span className="brand-mark" aria-hidden="true"><i /></span>
          <span>
            <strong>YORIMICHI</strong>
            <small>COMMUTE ROUTE SELECTOR</small>
          </span>
        </div>

        <nav className="mode-nav" aria-label="移動方向">
          <button
            type="button"
            className={mode === "office" ? "active" : ""}
            aria-pressed={mode === "office"}
            onClick={() => switchMode("office")}
          >
            出勤
          </button>
          <button
            type="button"
            className={mode === "home" ? "active" : ""}
            aria-pressed={mode === "home"}
            onClick={() => switchMode("home")}
          >
            帰宅
          </button>
        </nav>

        <div className="region-badge"><span />関東エリア限定</div>
      </header>

      <section className="workspace">
        <aside className="control-panel" aria-label="経路条件と候補">
          <div className="intro-row">
            <div>
              <p className="eyebrow">{mode === "home" ? "TONIGHT’S DETOUR" : "THIS MORNING’S DETOUR"}</p>
              <h1>いつもより、少しだけ<br />遠回りして{mode === "home" ? "帰る" : "向かう"}。</h1>
            </div>
            <button type="button" className="shuffle-button" onClick={shuffle} aria-label="経路候補を入れ替える">
              <span aria-hidden="true">↻</span> 別の3案
            </button>
          </div>
          <p className="lead">最短ではなく、歩く余白と乗る路線を変えたルートです。</p>

          <section className="journey" aria-label="デモ用の固定地点">
            <div className="preset-label"><span>DEMO PRESET</span><b>座標固定</b></div>
            {[mode === "home" ? OFFICE : HOME, mode === "home" ? HOME : OFFICE].map((place, index) => (
              <div className="place-wrap" key={place.name}>
                {index === 1 && <span className="place-axis" aria-hidden="true" />}
                <div className="place-row">
                  <span className={`place-dot ${index === 1 ? "destination" : ""}`} aria-hidden="true" />
                  <span className="place-copy">
                    <small>{index === 0 ? "START" : "GOAL"}</small>
                    <strong>{place.name}</strong>
                    <code>{place.coordinates}</code>
                  </span>
                  <span className="fixed-badge">固定</span>
                </div>
              </div>
            ))}

            <div className="condition-grid">
              <label className="time-field">
                <span>出発時刻</span>
                <input
                  type="time"
                  value={departure}
                  onChange={(event) => {
                    setDeparture(event.target.value);
                    setConfirmedId(null);
                  }}
                  aria-label="出発時刻"
                />
              </label>
              <div className="walk-field">
                <span>歩く余白</span>
                <div role="group" aria-label="歩きたい時間">
                  {[15, 25, 35].map((minutes) => (
                    <button
                      type="button"
                      key={minutes}
                      className={walkTarget === minutes ? "active" : ""}
                      aria-pressed={walkTarget === minutes}
                      onClick={() => changeWalkTarget(minutes)}
                    >
                      {minutes}分
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="section-head">
            <div><strong>今日の3ルート</strong><small>すべて乗換 1回</small></div>
            <span>徒歩量に近い順</span>
          </div>

          <div className="route-list" aria-label="経路候補">
            {routes.map((route, index) => {
              const active = route.id === selected.id;
              return (
                <button
                  type="button"
                  key={route.id}
                  className={`route-card ${active ? "active" : ""}`}
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedId(route.id);
                    setConfirmedId(null);
                  }}
                >
                  <span className="route-topline">
                    <i>{String.fromCharCode(65 + index)}</i>
                    <strong>{route.name}</strong>
                    <b>{route.total}<small>分</small></b>
                  </span>
                  <span className="route-summary">{route.summary}</span>
                  <span className="route-metrics">
                    <span>徒歩 <b>{route.walk}分</b></span>
                    <span>乗換 <b>1回</b></span>
                    <span className="freshness">新鮮度 {route.freshness}<i><em style={{ width: `${route.freshness}%` }} /></i></span>
                  </span>
                </button>
              );
            })}
          </div>

          <label className="preference">
            <span><strong>前回と違う道を優先</strong><small>最近7日間の経路を避けて提案</small></span>
            <input type="checkbox" checked={avoidRecent} onChange={(event) => setAvoidRecent(event.target.checked)} />
            <i aria-hidden="true" />
          </label>
        </aside>

        <section className={`map-panel ${view === "city" ? "city-view" : ""}`} aria-label="選択中の経路図">
          <div className="map-toolbar">
            <div className="selected-route-label">
              <small>SELECTED ROUTE</small>
              <strong>{selected.shortName}</strong>
            </div>
            <span className="toolbar-divider" />
            <div className="departure-pill"><b>{departure}</b><span>発 / 平日</span></div>
            <div className="view-switch" role="group" aria-label="地図表示">
              <button type="button" className={view === "rail" ? "active" : ""} aria-pressed={view === "rail"} onClick={() => setView("rail")}>路線図</button>
              <button type="button" className={view === "city" ? "active" : ""} aria-pressed={view === "city"} onClick={() => setView("city")}>街の道</button>
            </div>
          </div>

          <div className="map-legend"><span><i />鉄道</span><span><i className="walk" />歩く区間</span></div>

          <div className={`network ${selected.mapClass}`} aria-hidden="true">
            <span className="ghost g1" /><span className="ghost g2" /><span className="ghost g3" />
            <span className="ghost g4" /><span className="ghost g5" /><span className="ghost g6" />
            <div className="active-path">
              <span className="active-line line-1" />
              <span className="active-line line-2" />
              <span className="active-line line-3" />
            </div>
            {stations.map(([label, position, kind]) => (
              <span key={label} className={`station station-${position} ${kind}`} data-label={label} />
            ))}
            <span className="walk-note">徒歩 {selected.walk}分 · {selected.distance}</span>
          </div>

          <section className="route-detail" aria-live="polite">
            <div className="detail-main">
              <div className="detail-heading">
                <strong>{selected.name}</strong>
                <span>{selected.caption}</span>
              </div>
              <div className="timeline">
                {selected.stops.map((stop, index) => (
                  <div className="timeline-part" key={`${selected.id}-${stop.place}`}>
                    <div className="timeline-stop">
                      <small>{timeWithOffset(stop.time, offset)}</small>
                      <strong>{stop.place}</strong>
                    </div>
                    {selected.segments[index] && (
                      <div className={`timeline-segment ${selected.segments[index].kind}`}>
                        <i />
                        <small>{selected.segments[index].label}</small>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="detail-side">
              <div className="arrival"><span>到着予定</span><strong>{timeWithOffset(selected.arrival, offset)}<small>（{selected.total}分）</small></strong></div>
              <button
                type="button"
                className={confirmedId === selected.id ? "confirmed" : ""}
                onClick={() => setConfirmedId(selected.id)}
              >
                {confirmedId === selected.id ? "このルートに決めました ✓" : `このルートで${mode === "home" ? "帰る" : "向かう"}`}
              </button>
            </div>
          </section>

          <div className="map-stamp">KANTO / DEMO DATA</div>
        </section>
      </section>
    </main>
  );
}
