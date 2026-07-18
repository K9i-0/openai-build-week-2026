"use client";

import { useMemo, useState } from "react";

type TravelMode = "home" | "office";
type MapRouteKey = "map-a" | "map-b" | "map-c";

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
  segments: {
    label: string;
    kind: "walk" | "rail" | "rail-alt";
    boardTime?: string;
    maps?: { origin: string; destination: string };
  }[];
  mapClass: MapRouteKey;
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
        {
          label: "徒歩 26分",
          kind: "walk",
          maps: { origin: OFFICE.coordinates, destination: "銀座駅, 東京都" },
        },
        { label: "丸ノ内線 18分", kind: "rail", boardTime: "18:36" },
        { label: "中央線快速 13分", kind: "rail-alt", boardTime: "18:54" },
      ],
      mapClass: "map-a",
    },
    {
      id: "b",
      name: "新橋から、西荻窪で降りる",
      shortName: "西荻窪で降りる",
      total: 69,
      walk: 31,
      distance: "2.5 km",
      freshness: 94,
      arrival: "19:19",
      summary: "虎ノ門ヒルズ → 新橋 → 新宿 → 西荻窪 → 自宅",
      caption: "新橋まで歩き、西荻窪から住宅街を一駅ぶん歩きます。",
      stops: [
        { time: "18:10", place: "虎ノ門" },
        { time: "18:27", place: "新橋" },
        { time: "18:48", place: "新宿" },
        { time: "19:05", place: "西荻窪" },
        { time: "19:19", place: "自宅" },
      ],
      segments: [
        {
          label: "徒歩 17分",
          kind: "walk",
          maps: { origin: OFFICE.coordinates, destination: "新橋駅, 東京都" },
        },
        { label: "山手線 19分", kind: "rail", boardTime: "18:29" },
        { label: "中央・総武線 17分", kind: "rail-alt", boardTime: "18:48" },
        {
          label: "徒歩 14分",
          kind: "walk",
          maps: { origin: "西荻窪駅, 東京都", destination: HOME.coordinates },
        },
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
        { label: "日比谷線 18分", kind: "rail", boardTime: "18:10" },
        {
          label: "徒歩 28分",
          kind: "walk",
          maps: { origin: "中目黒駅, 東京都", destination: "渋谷駅, 東京都" },
        },
        { label: "井の頭線 24分", kind: "rail-alt", boardTime: "18:56" },
      ],
      mapClass: "map-c",
    },
  ],
  office: [
    {
      id: "d",
      name: "西荻窪から朝の中央線",
      shortName: "西荻窪モーニング",
      total: 75,
      walk: 39,
      distance: "3.0 km",
      freshness: 91,
      arrival: "09:55",
      summary: "自宅 → 西荻窪 → 代々木 → 新橋 → 虎ノ門",
      caption: "住宅街を西荻窪へ。混みやすい吉祥寺駅をあえて外します。",
      stops: [
        { time: "08:40", place: "自宅" },
        { time: "09:02", place: "西荻窪" },
        { time: "09:24", place: "代々木" },
        { time: "09:38", place: "新橋" },
        { time: "09:55", place: "虎ノ門" },
      ],
      segments: [
        {
          label: "徒歩 22分",
          kind: "walk",
          maps: { origin: HOME.coordinates, destination: "西荻窪駅, 東京都" },
        },
        { label: "中央・総武線 22分", kind: "rail-alt", boardTime: "09:02" },
        { label: "山手線 14分", kind: "rail", boardTime: "09:24" },
        {
          label: "徒歩 17分",
          kind: "walk",
          maps: { origin: "新橋駅, 東京都", destination: OFFICE.coordinates },
        },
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
        { label: "中央線快速 16分", kind: "rail-alt", boardTime: "08:40" },
        { label: "丸ノ内線 19分", kind: "rail", boardTime: "08:56" },
        {
          label: "徒歩 20分",
          kind: "walk",
          maps: { origin: "銀座駅, 東京都", destination: OFFICE.coordinates },
        },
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
        { label: "井の頭線 24分", kind: "rail-alt", boardTime: "08:40" },
        {
          label: "徒歩 30分",
          kind: "walk",
          maps: { origin: "渋谷駅, 東京都", destination: "中目黒駅, 東京都" },
        },
        { label: "日比谷線 14分", kind: "rail", boardTime: "09:34" },
      ],
      mapClass: "map-c",
    },
  ],
};

const stations = [
  { label: "吉祥寺", position: "kichi", kind: "home", x: 9.5, y: 13.5 },
  { label: "西荻窪", position: "nishi", kind: "", x: 20.5, y: 25.5 },
  { label: "荻窪", position: "ogikubo", kind: "", x: 32.5, y: 34.5 },
  { label: "新宿", position: "shinjuku", kind: "major", x: 55.5, y: 51.5 },
  { label: "四ツ谷", position: "yotsuya", kind: "", x: 65.5, y: 42.5 },
  { label: "銀座", position: "ginza", kind: "major", x: 75.5, y: 27.5 },
  { label: "新橋", position: "shimbashi", kind: "", x: 79.5, y: 65.5 },
  { label: "渋谷", position: "shibuya", kind: "major", x: 39.5, y: 69.5 },
  { label: "恵比寿", position: "ebisu", kind: "", x: 49.5, y: 77.5 },
  { label: "中目黒", position: "nakame", kind: "", x: 34.5, y: 85.5 },
  { label: "虎ノ門ヒルズ", position: "office", kind: "office", x: 68.5, y: 87.5 },
] as const;

const mapRouteStations: Record<MapRouteKey, string[]> = {
  "map-a": ["office", "ginza", "shinjuku", "kichi"],
  "map-b": ["office", "shimbashi", "shinjuku", "nishi", "kichi"],
  "map-c": ["office", "nakame", "shibuya", "kichi"],
};

const routeSegmentPaths: Record<string, string[]> = {
  a: [
    "M 68.5 87.5 C 68.5 69 70 47 75.5 27.5",
    "M 75.5 27.5 C 70 36 64 45 55.5 51.5",
    "M 55.5 51.5 C 43 43 27 27 9.5 13.5",
  ],
  b: [
    "M 68.5 87.5 C 72 79 76 70 79.5 65.5",
    "M 79.5 65.5 C 72 61 63 55 55.5 51.5",
    "M 55.5 51.5 C 45 43 34 32 20.5 25.5",
    "M 20.5 25.5 C 16 21 13 17 9.5 13.5",
  ],
  c: [
    "M 68.5 87.5 C 55 87.5 44 86.5 34.5 85.5",
    "M 34.5 85.5 C 35 80 37 74 39.5 69.5",
    "M 39.5 69.5 C 43 61 45 52 42 44 C 37 34 24 22 9.5 13.5",
  ],
  d: [
    "M 9.5 13.5 C 13 17 16 21 20.5 25.5",
    "M 20.5 25.5 C 34 32 45 43 55.5 51.5",
    "M 55.5 51.5 C 63 55 72 61 79.5 65.5",
    "M 79.5 65.5 C 76 70 72 79 68.5 87.5",
  ],
  e: [
    "M 9.5 13.5 C 27 27 43 43 55.5 51.5",
    "M 55.5 51.5 C 64 45 70 36 75.5 27.5",
    "M 75.5 27.5 C 70 47 68.5 69 68.5 87.5",
  ],
  f: [
    "M 9.5 13.5 C 24 22 37 34 42 44 C 45 52 43 61 39.5 69.5",
    "M 39.5 69.5 C 37 74 35 80 34.5 85.5",
    "M 34.5 85.5 C 44 86.5 55 87.5 68.5 87.5",
  ],
};

const segmentDirectionPoints: Record<string, { x: number; y: number; angle: number }[]> = {
  a: [{ x: 70, y: 62, angle: -83 }, { x: 66, y: 44, angle: 132 }, { x: 35, y: 31, angle: -140 }],
  b: [{ x: 75, y: 76, angle: -63 }, { x: 68, y: 58, angle: -150 }, { x: 38, y: 38, angle: -143 }, { x: 14, y: 19, angle: -132 }],
  c: [{ x: 51, y: 86, angle: -177 }, { x: 36, y: 78, angle: -73 }, { x: 28, y: 36, angle: -118 }],
  d: [{ x: 14, y: 19, angle: 48 }, { x: 38, y: 38, angle: 37 }, { x: 68, y: 58, angle: 30 }, { x: 75, y: 76, angle: 117 }],
  e: [{ x: 35, y: 31, angle: 40 }, { x: 66, y: 44, angle: -48 }, { x: 70, y: 62, angle: 97 }],
  f: [{ x: 28, y: 36, angle: 62 }, { x: 36, y: 78, angle: 107 }, { x: 51, y: 86, angle: 3 }],
};

const segmentCalloutPositions: Record<string, { x: number; y: number }[]> = {
  a: [{ x: 78, y: 67 }, { x: 74, y: 39 }, { x: 34, y: 39 }],
  b: [{ x: 82, y: 79 }, { x: 72, y: 58 }, { x: 40, y: 42 }, { x: 18, y: 20 }],
  c: [{ x: 55, y: 82 }, { x: 30, y: 76 }, { x: 25, y: 43 }],
  d: [{ x: 18, y: 20 }, { x: 40, y: 42 }, { x: 72, y: 58 }, { x: 82, y: 79 }],
  e: [{ x: 34, y: 39 }, { x: 70, y: 39 }, { x: 78, y: 67 }],
  f: [{ x: 25, y: 43 }, { x: 30, y: 76 }, { x: 55, y: 82 }],
};

function timeWithOffset(time: string, offset: number) {
  const [hours, minutes] = time.split(":").map(Number);
  const total = (hours * 60 + minutes + offset + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function googleMapsWalkingUrl(origin: string, destination: string) {
  const params = new URLSearchParams({
    api: "1",
    origin,
    destination,
    travelmode: "walking",
    utm_source: "yorimichi",
    utm_campaign: "walking_directions_request",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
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
  const selectedMapStations = mapRouteStations[selected.mapClass];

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
            <small>通勤ルートセレクター</small>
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
          <section className="journey" aria-label="デモ用の固定地点">
            <div className="preset-label"><span>出発地・目的地</span><b>体験用プリセット</b></div>
            <div className="compact-journey-summary">
              <span><small>出発</small><strong>{mode === "home" ? OFFICE.shortName : HOME.shortName}</strong></span>
              <i aria-hidden="true">→</i>
              <span><small>到着</small><strong>{mode === "home" ? HOME.shortName : OFFICE.shortName}</strong></span>
            </div>
            {[mode === "home" ? OFFICE : HOME, mode === "home" ? HOME : OFFICE].map((place, index) => (
              <div className="place-wrap" key={place.name}>
                {index === 1 && <span className="place-axis" aria-hidden="true" />}
                <div className="place-row">
                  <span className={`place-dot ${index === 1 ? "destination" : ""}`} aria-hidden="true" />
                  <span className="place-copy">
                    <small>{index === 0 ? "出発" : "到着"}</small>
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
            <div className="section-actions">
              <span>徒歩量に近い順</span>
              <button type="button" className="shuffle-button route-shuffle" onClick={shuffle} aria-label="経路候補を入れ替える">
                <span aria-hidden="true">↻</span> 別の3案
              </button>
            </div>
          </div>

          <div className="route-list" aria-label="経路候補">
            {routes.map((route, index) => {
              const active = route.id === selected.id;
              const firstRail = route.segments.find((segment) => segment.kind !== "walk");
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
                    <span className="next-train">次の電車 <b>{timeWithOffset(firstRail?.boardTime ?? route.stops[0].time, offset)} 乗車</b></span>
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
              <small>選んだルート</small>
              <strong>{selected.shortName}</strong>
            </div>
            <span className="toolbar-divider" />
            <div className="departure-pill"><b>{departure}</b><span>発 / 平日</span></div>
            <div className="view-switch" role="group" aria-label="地図表示">
              <button type="button" className={view === "rail" ? "active" : ""} aria-pressed={view === "rail"} onClick={() => setView("rail")}>路線図</button>
              <button type="button" className={view === "city" ? "active" : ""} aria-pressed={view === "city"} onClick={() => setView("city")}>街の道</button>
            </div>
          </div>

          <div className="map-legend">
            {selected.segments.filter((segment) => segment.kind !== "walk").map((segment, index) => (
              <span key={`legend-${selected.id}-${segment.label}`}>
                <i className={`rail-tone-${index + 1}`} />{segment.label.replace(/\s+\d+分$/, "")}
              </span>
            ))}
            {selected.segments.some((segment) => segment.kind === "walk") && <span><i className="walk" />徒歩</span>}
            <span className="direction-key"><b>→</b>進行方向</span>
          </div>

          <div className={`network ${selected.mapClass}`} aria-label={`${selected.name}の地図と経路要点`}>
            <span className="ghost g1" aria-hidden="true" /><span className="ghost g2" aria-hidden="true" /><span className="ghost g3" aria-hidden="true" />
            <span className="ghost g4" aria-hidden="true" /><span className="ghost g5" aria-hidden="true" /><span className="ghost g6" aria-hidden="true" />
            <svg className="route-layer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {routeSegmentPaths[selected.id].map((path, index) => (
                <path className="route-path-halo" d={path} key={`halo-${selected.id}-${index}`} />
              ))}
              {routeSegmentPaths[selected.id].map((path, index) => {
                const segment = selected.segments[index];
                const isWalk = segment.kind === "walk";
                const railOrder = selected.segments.slice(0, index + 1).filter((item) => item.kind !== "walk").length;
                return (
                  <path
                    className={isWalk ? "route-path-walk" : `route-path-rail rail-tone-${railOrder}`}
                    d={path}
                    pathLength={isWalk ? 100 : undefined}
                    key={`segment-${selected.id}-${index}`}
                  />
                );
              })}
            </svg>
            {selected.segments.map((segment, index) => {
              const isWalk = segment.kind === "walk";
              const railOrder = selected.segments.slice(0, index + 1).filter((item) => item.kind !== "walk").length;
              const point = segmentDirectionPoints[selected.id][index];
              return (
                <span
                  className={`direction-arrow ${isWalk ? "walk-tone" : `rail-tone-${railOrder}`}`}
                  style={{ left: `${point.x}%`, top: `${point.y}%`, transform: `translate(-50%, -50%) rotate(${point.angle}deg)` }}
                  key={`direction-${selected.id}-${index}`}
                  aria-hidden="true"
                >→</span>
              );
            })}
            {stations.map((station) => (
              <span
                key={station.label}
                className={`station station-${station.position} ${station.kind} ${selectedMapStations.includes(station.position) ? "route-station" : ""}`}
                data-label={station.label}
                style={{ left: `${station.x}%`, top: `${station.y}%` }}
                aria-hidden="true"
              />
            ))}
            <div className="map-callouts">
              {selected.segments.map((segment, index) => {
                const from = selected.stops[index];
                const to = selected.stops[index + 1];
                const isWalk = segment.kind === "walk";
                const railOrder = selected.segments.slice(0, index + 1).filter((item) => item.kind !== "walk").length;
                const point = segmentCalloutPositions[selected.id][index];
                return (
                  <article
                    className={`map-callout ${isWalk ? "walk-callout" : `rail-callout rail-tone-${railOrder}`}`}
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    key={`map-callout-${selected.id}-${index}`}
                  >
                    <span>{isWalk ? "徒歩区間" : railOrder === 1 ? "1本目の電車" : "乗換後の電車"}</span>
                    <strong>
                      {isWalk
                        ? segment.label
                        : `${timeWithOffset(segment.boardTime ?? from.time, offset)} 乗車`}
                    </strong>
                    <small>{segment.label} · {from.place} → {to.place}</small>
                    {isWalk && segment.maps && (
                      <a
                        href={googleMapsWalkingUrl(segment.maps.origin, segment.maps.destination)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${from.place}から${to.place}までの徒歩経路をGoogleマップで開く`}
                      >
                        Googleマップで開く <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          <section className="map-decision-bar" aria-live="polite">
            <div className="decision-route">
              <strong>{selected.name}</strong>
              <small>{selected.caption}</small>
            </div>
            <div className="arrival"><span>到着予定</span><strong>{timeWithOffset(selected.arrival, offset)}<small>（{selected.total}分）</small></strong></div>
            <button
              type="button"
              className={confirmedId === selected.id ? "confirmed" : ""}
              onClick={() => setConfirmedId(selected.id)}
            >
              {confirmedId === selected.id ? "このルートに決めました ✓" : `このルートで${mode === "home" ? "帰る" : "向かう"}`}
            </button>
          </section>
        </section>
      </section>
    </main>
  );
}
