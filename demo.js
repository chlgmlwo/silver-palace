// 거리의 미제 사건 데모. 장소와 사건은 데모용으로 지어낸 것입니다.
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const PLACES = {
    print:  { name: "인쇄소 골목", x: 120, y: 150 },
    square: { name: "시계탑 광장", x: 300, y: 150 },
    garden: { name: "온실 정원",   x: 480, y: 150 },
    dock:   { name: "강변 부두",   x: 110, y: 330 },
    theater:{ name: "극장가",      x: 300, y: 320 },
    depot:  { name: "철도 차고",   x: 490, y: 320 },
  };
  const STAGES = [
    {
      title: "멈춘 회중시계",
      text: "광장 분수대 옆에서 누군가 떨어뜨린 회중시계를 주웠습니다. 시계는 4시 15분에 멈춰 있습니다.",
      traits: ["뒷면에 검은 기계유 얼룩", "유리에 그을음이 끼어 있고 석탄 냄새가 남", "뚜껑 안쪽에 ‘제3 정비조’ 각인"],
      zone: ["dock", "depot"], zoneTip: "의심 구역: 기름을 많이 쓰는 곳",
      answer: "depot",
      wrong: {
        dock: "부두의 기름에는 비린내가 섞여 있습니다. 시계의 얼룩은 냄새가 다르고, 그을음도 설명되지 않습니다.",
        _: "기름 얼룩과 그을음이 함께 남을 만한 곳이 아닙니다.",
      },
      hint: "그을음과 석탄 냄새, 그리고 ‘정비조’. 증기 기관을 정비하는 곳은 어디일까요?",
      found: "차고 구석에서 찢긴 공연 전단 반쪽을 찾았습니다. 정비조 작업복 주머니에서 떨어진 듯합니다.",
      clue: "철도 차고: 시계 주인은 정비조와 관련 있음",
    },
    {
      title: "찢긴 공연 전단",
      text: "차고에서 찾은 전단 반쪽입니다. 공연 이름은 찢겨 나갔습니다.",
      traits: ["잉크가 덜 말라 손에 묻어남 (갓 찍은 것)", "활자 하나가 거꾸로 찍힌 인쇄 실수", "‘…시 15분 개막’이라는 문구"],
      zone: ["print", "theater"], zoneTip: "의심 구역: 종이와 공연에 관계된 곳",
      answer: "print",
      wrong: {
        theater: "극장 게시판의 전단은 잉크가 다 말라 있습니다. 이 전단은 방금 찍은 것이니, 찍은 곳을 먼저 찾아야 합니다.",
        _: "전단과 관계된 곳이 아닙니다.",
      },
      hint: "잉크가 마르지 않았다면, 아직 붙이러 가기도 전입니다. 만든 곳은 어디일까요?",
      found: "인쇄소 주인이 거꾸로 찍힌 활자를 알아봤습니다. 주문서에는 ‘오늘 4시 15분 개막, 객석 단체 예약: 제3 정비조’라고 적혀 있습니다.",
      clue: "인쇄소: 4시 15분 공연을 정비조가 단체 예약",
    },
    {
      title: "4시 15분",
      text: "시계가 멈춘 시간과 공연 개막 시간이 같습니다. 정비조는 지금 어디에 있을까요?",
      traits: ["회중시계가 멈춘 시간 4:15", "공연 개막 시간 4:15", "정비조가 객석을 단체 예약"],
      zone: ["theater", "square"], zoneTip: "의심 구역: 지금 사람이 모이는 곳",
      answer: "theater",
      wrong: {
        square: "광장의 시계탑은 정상적으로 움직입니다. 멈춘 시간은 시계탑이 아니라 공연과 맞아떨어집니다.",
        _: "지금 정비조가 모여 있을 곳이 아닙니다.",
      },
      hint: "단체 예약을 한 공연이 곧 시작됩니다.",
      found: "극장 객석에서 정비조를 만났습니다. 한 명이 빈 시계 줄을 만지작거리고 있습니다.",
      clue: "극장: 정비조 한 명의 시계 줄이 비어 있음",
    },
  ];
  const VERDICT = {
    q: "회중시계의 주인은 누구일까요?",
    options: [
      { t: "극장 배우. 공연 시간에 맞춰 시계를 맞춰 뒀다", ok: false, why: "배우라면 기계유와 그을음, 정비조 각인이 설명되지 않습니다." },
      { t: "인쇄소 주인. 전단을 배달하다 떨어뜨렸다", ok: false, why: "인쇄소 주인은 전단을 찍었을 뿐, 시계의 각인과 맞지 않습니다." },
      { t: "제3 정비조의 정비공. 공연을 보러 서두르다 떨어뜨렸다", ok: true },
    ],
    ending: "정비공에게 시계를 돌려주자 공연이 시작됩니다. 이후 철도 차고 앞에 정비조 NPC가 서 있고, 극장 앞에는 새 공연 포스터가 붙습니다. 사건 기록에 ‘멈춘 회중시계’가 남습니다.",
  };

  const $ = (id) => document.getElementById(id);
  const el = { step: $("dStep"), title: $("dTitle"), text: $("dText"), observe: $("dObserve"), traits: $("dTraits"), msg: $("dMsg"), hint: $("dHint"), board: $("dBoard"), tip: $("dTip"), zones: $("zones"), places: $("places") };
  if (!el.places) return;

  let s, observed, misses, clues, nodes = {};

  function svg(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent && parent.appendChild(n);
    return n;
  }

  function drawPlaces() {
    for (const [id, p] of Object.entries(PLACES)) {
      const g = svg("g", { class: "place locked", tabindex: "0", role: "button", "aria-label": p.name }, el.places);
      svg("circle", { cx: p.x, cy: p.y, r: 16 }, g);
      const t = svg("text", { x: p.x, y: p.y + 36, "text-anchor": "middle" }, g);
      t.textContent = p.name;
      g.addEventListener("click", () => go(id));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(id); } });
      nodes[id] = g;
    }
  }

  function setMsg(t, ok) { el.msg.textContent = t; el.msg.classList.toggle("ok", !!ok); }

  function renderBoard() {
    el.board.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      const li = document.createElement("li");
      li.textContent = clues[i] || "비어 있음";
      if (!clues[i]) li.className = "empty";
      el.board.appendChild(li);
    }
  }

  function stage() {
    const st = STAGES[s];
    observed = false; misses = 0;
    el.step.textContent = `사건 ${s + 1}/3 · 발견`;
    el.title.textContent = st.title;
    el.text.textContent = st.text;
    el.traits.innerHTML = "";
    el.observe.hidden = false; el.observe.disabled = false;
    el.hint.hidden = true;
    el.zones.innerHTML = "";
    el.tip.textContent = "관찰을 마치면 의심 구역이 표시됩니다. 장소를 눌러 이동하세요.";
    for (const id in nodes) nodes[id].classList.remove("wrong");
    for (const id in nodes) nodes[id].classList.add("locked");
    setMsg("");
  }

  function observe() {
    const st = STAGES[s];
    observed = true;
    el.observe.disabled = true;
    el.step.textContent = `사건 ${s + 1}/3 · 장소 추리`;
    st.traits.forEach((t, i) => setTimeout(() => {
      const li = document.createElement("li"); li.textContent = t; el.traits.appendChild(li);
    }, i * 250));
    // 정답만 가리키지 않도록 후보 장소 여러 곳을 넓게 감싼다
    st.zone.forEach((id) => { const p = PLACES[id]; svg("ellipse", { class: "zone", cx: p.x, cy: p.y + 8, rx: 92, ry: 62 }, el.zones); });
    for (const id in nodes) nodes[id].classList.remove("locked");
    el.tip.textContent = st.zoneTip + " (정확한 위치는 표시되지 않습니다)";
    setMsg("특징과 맞는 장소를 지도에서 고르세요.");
  }

  function go(id) {
    if (s >= STAGES.length) return;
    const st = STAGES[s];
    if (!observed) { setMsg("먼저 물건을 관찰하세요."); return; }
    if (nodes[id].classList.contains("done")) return;
    if (id === st.answer) {
      nodes[id].classList.add("done");
      clues.push(st.clue); renderBoard();
      setMsg(st.found, true);
      el.observe.hidden = true; el.hint.hidden = true; el.zones.innerHTML = "";
      s++;
      setTimeout(s < STAGES.length ? stage : verdict, 2600);
    } else {
      misses++;
      nodes[id].classList.add("wrong");
      setMsg(`${PLACES[id].name}: ${st.wrong[id] || st.wrong._}`);
      if (misses >= 2) el.hint.hidden = false;
    }
  }

  function verdict() {
    el.step.textContent = "결론 · 단서판";
    el.title.textContent = VERDICT.q;
    el.text.textContent = "단서판의 세 단서로 결론을 고르세요. 틀리면 가짜 결말을 보고 다시 추리할 수 있습니다.";
    el.traits.innerHTML = ""; el.observe.hidden = true; el.hint.hidden = true; setMsg("");
    const box = document.createElement("div"); box.className = "verdict";
    VERDICT.options.forEach((o) => {
      const b = document.createElement("button"); b.className = "btn"; b.textContent = o.t;
      b.addEventListener("click", () => {
        if (o.ok) {
          box.remove();
          el.step.textContent = "해결 · 도시 변화";
          el.title.textContent = "사건 해결";
          el.text.textContent = VERDICT.ending;
          setMsg("데모 끝. 처음부터 다시 해볼 수 있습니다.", true);
          const r = document.createElement("button"); r.className = "btn ghost"; r.textContent = "다시 하기";
          r.addEventListener("click", () => { r.remove(); start(); });
          el.text.after(r);
        } else {
          setMsg("가짜 결말: " + o.why);
        }
      });
      box.appendChild(b);
    });
    el.text.after(box);
  }

  function start() {
    s = 0; clues = [];
    for (const id in nodes) nodes[id].classList.remove("done", "wrong");
    renderBoard(); stage();
  }

  el.observe.addEventListener("click", observe);
  el.hint.addEventListener("click", () => setMsg("힌트: " + STAGES[s].hint));
  drawPlaces(); start();
})();
