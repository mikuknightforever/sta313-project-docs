(() => {
  "use strict";
  const bands = [
    {key: "moa19", label: "19+ months", color: "#bed7f1"},
    {key: "moa1318", label: "13–18 months", color: "#76abe2"},
    {key: "moa512", label: "5–12 months", color: "#397cc2"},
    {key: "moa04", label: "0–4 months", color: "#244d80"}
  ];
  const periods = [["2009 Q2", "2019 Q4"], ["2019 Q4", "2022 Q1"], ["2022 Q1", "2026 Q1"], null];
  const state = {mode: "count", band: null, period: 0, index: 92};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const format = d3.format(",.0f"), percent = value => d3.format(".1f")(value) + "%";
  const $ = selector => document.querySelector(selector);
  const chrome = ".chapter-heading, .periods, .story-text, .chart-tools, .chart-figure figcaption, .chart-connection";
  let rows = [], charts = [], animation = 0, playing = false, generation = 0;
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const date = (year, month) => new Date(Date.UTC(year, month - 1, 1));
  const covid = [date(2020, 3), new Date(Date.UTC(2023, 4, 31))];

  async function load() {
    $("#load-error").hidden = true;
    try {
      rows = await d3.csv("../../../datasets/ONT-SA/selected/ont-sa-characteristic-ow-ont.csv", d => {
        const row = {date: date(+d.year, +d.month), label: d.year + " Q" + d.quarter, cases: +d.cases};
        bands.forEach(b => row[b.key] = +d[b.key]);
        row.share = row.moa19 / row.cases * 100;
        return row;
      });
      rows.sort((a, b) => a.date - b.date);
      if (!rows.length || rows.some(r => !Number.isFinite(r.share))) throw new Error("Invalid duration data");
      state.index = rows.length - 1;
      $("#quarter").max = rows.length - 1;
      const last = rows.at(-1);
      $("#latest").textContent = last.label + " · " + percent(last.share) + " of cases open for 19+ months.";
      render();
      document.body.dataset.ready = "true";
    } catch (error) {
      $("#load-error").hidden = false;
      $("#latest").textContent = "Quarterly data is temporarily unavailable.";
      console.error(error);
    }
  }

  function renderStory() {
    const pair = periods[state.period];
    const last = rows.at(-1), peak = d3.greatest(rows, r => r.share);
    if (!pair) {
      $("#story-text").textContent = "The long-term share peaked at " + percent(peak.share) + " in " + peak.label +
        ". In " + last.label + " it was " + percent(last.share) + ". Explore any quarter below.";
      return;
    }
    const [a, b] = pair.map(label => rows.find(r => r.label === label));
    if (state.period === 0) {
      $("#story-text").textContent = "From " + a.label + " to " + b.label + ", the long-term share rose from " +
        percent(a.share) + " to " + percent(b.share) + ". Cases open for 19+ months grew from " + format(a.moa19) + " to " + format(b.moa19) + ".";
    } else if (state.period === 1) {
      $("#story-text").textContent = "The total caseload fell from " + format(a.cases) + " to " + format(b.cases) +
        ", while long-term cases changed from " + format(a.moa19) + " to " + format(b.moa19) +
        ". A smaller denominator helped lift the long-term share to " + percent(b.share) + ". These data alone cannot explain the decline in total cases.";
    } else {
      const low = d3.least(rows.filter(r => r.date >= a.date), r => r.share);
      $("#story-text").textContent = "After " + a.label + ", the long-term share fell to " + percent(low.share) +
        " in " + low.label + ", then reached " + percent(b.share) + " in " + b.label +
        ". By then, " + format(b.moa19) + " of " + format(b.cases) + " open cases had lasted 19+ months.";
    }
  }

  function draw(host, height, domain, tickFormat, label) {
    const width = host.clientWidth, m = {top: 24, right: 12, bottom: 28, left: 48};
    const iw = width - m.left - m.right, ih = height - m.top - m.bottom;
    const x = d3.scaleUtc().domain(d3.extent(rows, r => r.date)).range([0, iw]);
    const y = d3.scaleLinear().domain(domain).nice().range([ih, 0]);
    const svg = d3.select(host).append("svg").attr("width", width).attr("height", height)
      .attr("role", "img").attr("aria-label", label);
    const g = svg.append("g").attr("transform", "translate(" + m.left + "," + m.top + ")");
    g.append("rect").attr("x", x(covid[0])).attr("width", x(covid[1]) - x(covid[0])).attr("height", ih).attr("fill", "#e9dcc711");
    if (host.id === "area") g.append("text").attr("x", x(covid[0]) + 4).attr("y", -8).attr("fill", "#a9b4ba").attr("font-size", 10).text("Pandemic");
    if (periods[state.period]) {
      const [a, b] = periods[state.period].map(label => rows.find(r => r.label === label));
      g.append("rect").attr("x", x(a.date)).attr("width", x(b.date) - x(a.date)).attr("height", ih)
        .attr("fill", "#bed7f108").attr("stroke", "#bed7f14a");
    }
    g.append("g").attr("class", "grid").call(d3.axisLeft(y).ticks(4).tickSize(-iw).tickFormat(""));
    g.append("g").attr("class", "axis").call(d3.axisLeft(y).ticks(4).tickFormat(tickFormat).tickSizeOuter(0));
    g.append("g").attr("class", "axis time-axis").attr("transform", "translate(0," + ih + ")")
      .call(d3.axisBottom(x).ticks(d3.utcYear.every(width < 600 ? 5 : 2)).tickFormat(d3.utcFormat("%Y")).tickSizeOuter(0));
    const marks = g.append("g").attr("class", "data-marks");
    const cursor = g.append("g").attr("class", "cursor").attr("pointer-events", "none");
    cursor.append("line").attr("y1", 0).attr("y2", ih).attr("stroke", "#f0eee7").attr("stroke-width", 1).attr("stroke-dasharray", "3 3");
    cursor.append("circle").attr("r", 4).attr("fill", "#f0eee7").attr("stroke", "#101417").attr("stroke-width", 2);
    const overlay = g.append("rect").attr("width", iw).attr("height", ih).attr("fill", "transparent");
    overlay.on("pointermove pointerdown", event => {
      const [px] = d3.pointer(event, overlay.node());
      state.index = d3.bisector(r => r.date).center(rows, x.invert(px));
      updateReadout();
    });
    return {svg, g, marks, x, y, cursor, ih, iw, m};
  }

  function render() {
    if (!rows.length) return;
    renderStory();
    $("#area").replaceChildren(); $("#line").replaceChildren();
    const share = state.mode === "share";
    const area = draw($("#area"), innerWidth < 700 ? 270 : 310,
      [0, share ? 100 : d3.max(rows, r => r.cases)],
      share ? v => v + "%" : v => v === 0 ? "0" : v / 1000 + "k",
      "Ontario open OW cases by duration, 2003 to 2026");
    const keys = state.band ? [state.band] : bands.map(b => b.key);
    const stacked = d3.stack().keys(keys).value((r, key) => share ? r[key] / r.cases * 100 : r[key])(rows);
    area.marks.selectAll("path").data(stacked).join("path").attr("class", "duration-area")
      .attr("fill", s => bands.find(b => b.key === s.key).color).attr("stroke", "#101417").attr("stroke-width", .6)
      .attr("d", d3.area().x(d => area.x(d.data.date)).y0(d => area.y(d[0])).y1(d => area.y(d[1])));
    $("#area-title").textContent = share ? "The duration mix, as a share of open cases" : "Open cases, by time on assistance";
    const line = draw($("#line"), innerWidth < 700 ? 190 : 220, [0, 80], v => v + "%", "Share of Ontario OW cases open for 19 months or more");
    line.marks.append("path").datum(rows).attr("class", "share-line").attr("fill", "none").attr("stroke", "#bed7f1").attr("stroke-width", 2.5)
      .attr("d", d3.line().x(r => line.x(r.date)).y(r => line.y(r.share)));
    const points = periods[state.period] ? periods[state.period].map(label => rows.find(r => r.label === label)) : [d3.greatest(rows, r => r.share), rows.at(-1)];
    points.forEach((r, i) => {
      const px = line.x(r.date), py = line.y(r.share), right = px > line.iw * .7;
      line.marks.append("circle").attr("cx", px).attr("cy", py).attr("r", 4).attr("fill", "#bed7f1");
      line.marks.append("text").attr("x", px + (right ? -6 : 6)).attr("y", py - 12 - (i === 0 ? 2 : 0))
        .attr("text-anchor", right ? "end" : "start").attr("fill", "#f0eee7").attr("font-size", 11)
        .text(percent(r.share) + " · " + r.label);
    });
    charts = [area, line];
    updateReadout();
  }

  function updateReadout() {
    const row = rows[state.index];
    if (!row) return;
    $("#quarter").value = state.index;
    $("#quarter-label").textContent = row.label;
    $("#readout").innerHTML = bands.map(b => "<div>" + b.label + "<b>" + format(row[b.key]) + "</b>" + percent(row[b.key] / row.cases * 100) + "</div>").join("") +
      "<div>All open cases<b>" + format(row.cases) + "</b>Ontario Works</div>";
    charts.forEach((chart, i) => {
      const value = i === 1 ? row.share : state.mode === "share" ? (state.band ? row[state.band] / row.cases * 100 : 100) : (state.band ? row[state.band] : row.cases);
      chart.cursor.attr("transform", "translate(" + chart.x(row.date) + ",0)");
      chart.cursor.select("circle").attr("cy", chart.y(value));
    });
  }

  bands.forEach(b => {
    const button = document.createElement("button");
    button.innerHTML = '<i style="--swatch:' + b.color + '"></i>' + b.label;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      state.band = state.band === b.key ? null : b.key;
      document.querySelectorAll("#legend button").forEach((el, i) => el.setAttribute("aria-pressed", String(bands[i].key === state.band)));
      render();
    });
    $("#legend").append(button);
  });
  document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach(el => el.setAttribute("aria-pressed", String(el === button)));
    render();
  }));
  document.querySelectorAll("[data-period]").forEach(button => button.addEventListener("click", () => {
    state.period = +button.dataset.period;
    document.querySelectorAll("[data-period]").forEach(el => el.setAttribute("aria-pressed", String(el === button)));
    render();
  }));
  $("#quarter").addEventListener("input", event => { state.index = +event.target.value; updateReadout(); });
  $("#retry").addEventListener("click", load);
  new ResizeObserver(() => render()).observe($("#area"));

  function finish() {
    cancelAnimationFrame(animation);
    generation++;
    playing = false;
    $("#intro").hidden = true;
    $("#analysis").inert = false;
    $("#analysis").style.opacity = "1";
    document.body.classList.add("entered");
    document.querySelectorAll(".data-marks").forEach(el => el.style.clipPath = "");
    document.querySelectorAll(chrome).forEach(el => el.style.opacity = "");
    $("#chapter-title").focus({preventScroll: true});
  }

  function play() {
    if (playing) return;
    if (reduced.matches) { finish(); return; }
    playing = true;
    $("#enter").hidden = true;
    const start = performance.now(), token = ++generation;
    let positioned = false;
    function frame(now) {
      if (token !== generation) return;
      const t = (now - start) / 1000;
      const entry = ease(t / 1.2);
      $(".room").style.opacity = 1 - entry;
      $(".opening-copy").style.opacity = 1 - entry;
      $("#scene").style.transform = "translate(-50%,-50%) scale(" + (1 + entry * .45) + ")";
      const dusk = ease((t - 2.1) / 1.1), night = ease((t - 3) / .6);
      const warm = d3.interpolateRgb("#d1bfb3", "#be7950")(dusk);
      $(".sky").style.background = d3.interpolateRgb(warm, "#101417")(night);
      $(".city").style.filter = "brightness(" + (1 - night * .55) + ")";
      const rise = (selector, phase) => {
        const u = clamp(phase);
        const el = $(selector);
        el.style.left = (8 + 84 * u) + "%";
        el.style.top = (62 - 53 * Math.sin(u * Math.PI)) + "%";
        el.style.opacity = phase >= 0 && phase <= 1 ? Math.min(1, u * 12, (1 - u) * 12) : 0;
      };
      rise(".sun", (t - 1.2) / 1.6);
      rise(".moon", (t - 2.8) / 1.6);
      const questionOpacity = ease((t - 3.1) / .5) * (1 - ease((t - 4.5) / .6));
      $(".question").style.opacity = questionOpacity;
      $(".question").style.transform = "translateY(" + (20 * (1 - ease((t - 3.1) / .5))) + "px)";
      const morph = ease((t - 4.2) / 1.3);
      $("#scene").style.opacity = 1 - ease((t - 4.2) / .7);
      $("#analysis").style.opacity = ease((t - 4.6) / 1.2);
      document.querySelectorAll(chrome).forEach(el => el.style.opacity = ease((t - 5.4) / .6));
      // The same SVG path bends into the first chart's real, measured time axis.
      if (t >= 4.2 && !positioned) {
        const bounds = $("#area").getBoundingClientRect();
        scrollTo({top: Math.max(0, scrollY + bounds.bottom - innerHeight + 80), behavior: "instant"});
        positioned = true;
      }
      const rect = $("#area").getBoundingClientRect();
      const chart = charts[0];
      const endY = chart ? rect.top + chart.m.top + chart.ih : innerHeight * .75;
      const startX = innerWidth * .08, endX = innerWidth * .92;
      const points = d3.range(61).map(i => {
        const u = i / 60;
        const arcY = innerHeight * (.62 - .53 * Math.sin(u * Math.PI));
        return [(1 - morph) * (startX + (endX - startX) * u) + morph * (rect.left + 48 + Math.max(1, rect.width - 60) * u),
          arcY * (1 - morph) + endY * morph];
      });
      $("#orbit").setAttribute("d", d3.line()(points));
      $(".sky-track").style.opacity = ease((t - 3.6) / .5) * (1 - ease((t - 5.4) / .6));
      $("#intro").style.background = "transparent";
      $(".sky").style.opacity = 1 - ease((t - 4.6) / 1.1);
      document.querySelectorAll(".data-marks").forEach(el => el.style.clipPath = "inset(" + ((1 - ease((t - 4.9) / 1)) * 100) + "% 0 0 0)");
      if (t >= 6) finish(); else animation = requestAnimationFrame(frame);
    }
    animation = requestAnimationFrame(frame);
  }

  function replay() {
    cancelAnimationFrame(animation); generation++; playing = false;
    scrollTo({top: 0, behavior: "instant"});
    document.body.classList.remove("entered");
    $("#analysis").inert = true; $("#analysis").style.opacity = "0";
    $("#intro").hidden = false; $("#intro").removeAttribute("style");
    ["#scene", ".room", ".city", ".sky", ".opening-copy", ".sun", ".moon", ".question", ".sky-track"].forEach(selector => $(selector).removeAttribute("style"));
    $("#orbit").setAttribute("d", "");
    $("#enter").hidden = false;
    $("#enter").focus({preventScroll: true});
  }
  $("#enter").addEventListener("click", play);
  $("#skip").addEventListener("click", finish);
  $("#replay").addEventListener("click", replay);
  reduced.addEventListener("change", () => { if (playing && reduced.matches) finish(); });
  load();
})();
