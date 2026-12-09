(function () {
  "use strict";
  var S = window.SLIDES;
  var $ = function (id) { return document.getElementById(id); };
  var cur = 0;

  // ---------- Slides ----------
  S.forEach(function (s) { var im = new Image(); im.src = s.img; }); // preload: no waiting when changing slides

  var thumbs = $("thumbs");
  S.forEach(function (s, i) {
    var li = document.createElement("li");
    li.title = s.n + ". " + s.titulo;
    li.innerHTML = '<img loading="lazy" alt="" src="' + s.img + '">';
    li.addEventListener("click", function () { go(i); });
    thumbs.appendChild(li);
  });

  function go(i) {
    if (i < 0 || i >= S.length) return;
    cur = i;
    var s = S[i];
    $("slideImg").src = s.img;
    $("slideImg").alt = "Diapositiva " + s.n + ": " + s.titulo;
    $("counter").textContent = s.n + " / " + S.length;
    $("who-chip").textContent = s.quien;
    $("slideTitle").textContent = s.n + ". " + s.titulo;
    $("scriptText").textContent = s.guion;
    var nx = S[i + 1];
    $("nextTitle").textContent = nx ? nx.titulo : "Fin";
    $("nextWho").textContent = nx ? nx.quien : "";
    Array.prototype.forEach.call(thumbs.children, function (li, k) { li.classList.toggle("on", k === i); });
    thumbs.children[i].scrollIntoView({ block: "nearest", inline: "nearest" });
    $("prev").disabled = i === 0;
    $("next").disabled = i === S.length - 1;
    mark("slide");
  }

  $("prev").addEventListener("click", function () { go(cur - 1); });
  $("next").addEventListener("click", function () { go(cur + 1); });
  $("full").addEventListener("click", toggleFull);
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else $("frame").requestFullscreen();
  }
  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "SELECT") return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
    else if (e.key === "f" || e.key === "F") toggleFull();
  });

  // ---------- Camera ----------
  var stream = null;
  async function startCam() {
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
    var camId = $("camSel").value, micId = $("micSel").value;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: camId ? { exact: camId } : undefined,
          width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 }
        },
        audio: {
          deviceId: micId ? { exact: micId } : undefined,
          echoCancellation: true, noiseSuppression: true, autoGainControl: true,
          sampleRate: 48000, channelCount: 1
        }
      });
    } catch (err) {
      alert("No se pudo acceder a la cámara o al micrófono: " + err.message);
      return;
    }
    $("cam").srcObject = stream;
    $("camBox").classList.remove("hidden");
    $("btnCam").textContent = "Cámara activa";
    $("btnStart").disabled = false;
    await listDevices();
  }
  async function listDevices() {
    var devs = await navigator.mediaDevices.enumerateDevices();
    var vt = stream.getVideoTracks()[0], at = stream.getAudioTracks()[0];
    fill($("camSel"), devs.filter(function (d) { return d.kind === "videoinput"; }), vt && vt.getSettings().deviceId);
    fill($("micSel"), devs.filter(function (d) { return d.kind === "audioinput"; }), at && at.getSettings().deviceId);
  }
  function fill(sel, list, active) {
    sel.innerHTML = "";
    list.forEach(function (d, i) {
      var o = document.createElement("option");
      o.value = d.deviceId; o.textContent = d.label || ("Dispositivo " + (i + 1));
      if (d.deviceId === active) o.selected = true;
      sel.appendChild(o);
    });
  }
  $("btnCam").addEventListener("click", startCam);
  $("camSel").addEventListener("change", function () { if (!rec) startCam(); });
  $("micSel").addEventListener("change", function () { if (!rec) startCam(); });

  // ---------- Recorder ----------
  var rec = null, chunks = [], marks = [], mime = "", ext = "webm";
  var activeMs = 0, runningSince = 0, timer = null, startedAt = null;

  function pickMime() {
    var opts = [
      ["video/mp4;codecs=avc1.640028,mp4a.40.2", "mp4"],
      ["video/mp4", "mp4"],
      ["video/webm;codecs=vp9,opus", "webm"],
      ["video/webm;codecs=vp8,opus", "webm"],
      ["video/webm", "webm"]
    ];
    for (var i = 0; i < opts.length; i++) {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported(opts[i][0])) { ext = opts[i][1]; return opts[i][0]; }
    }
    return "";
  }
  function elapsed() { return activeMs + (runningSince ? performance.now() - runningSince : 0); }
  function fmt(ms) {
    var s = Math.floor(ms / 1000), m = Math.floor(s / 60);
    return String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function mark(type) {
    if (!rec) return;
    var s = S[cur];
    marks.push({ t: +(elapsed() / 1000).toFixed(3), evento: type, diapositiva: s.n, id: s.id, titulo: s.titulo, habla: s.quien });
  }
  function setState(state) {
    $("recDot").className = "dot" + (state === "rec" ? " on" : state === "paused" ? " paused" : "");
    $("btnStart").disabled = state !== "idle" || !stream;
    $("btnPause").disabled = state === "idle";
    $("btnStop").disabled = state === "idle";
    $("btnPause").textContent = state === "paused" ? "▶ Reanudar" : "❚❚ Pausar";
    $("btnCam").disabled = state !== "idle";
    $("camSel").disabled = $("micSel").disabled = state !== "idle";
  }

  $("btnStart").addEventListener("click", function () {
    if (!stream) return;
    mime = pickMime();
    chunks = []; marks = []; activeMs = 0;
    rec = new MediaRecorder(stream, {
      mimeType: mime || undefined,
      videoBitsPerSecond: 8000000,
      audioBitsPerSecond: 192000
    });
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = finish;
    rec.start(1000);
    startedAt = new Date();
    runningSince = performance.now();
    mark("inicio");
    $("lnkVideo").classList.add("hidden"); $("lnkMarks").classList.add("hidden");
    timer = setInterval(function () { $("recTime").textContent = fmt(elapsed()); }, 250);
    setState("rec");
  });

  $("btnPause").addEventListener("click", function () {
    if (!rec) return;
    if (rec.state === "recording") {
      rec.pause();
      activeMs += performance.now() - runningSince; runningSince = 0;
      mark("pausa");
      setState("paused");
    } else if (rec.state === "paused") {
      rec.resume();
      runningSince = performance.now();
      mark("reanuda");
      setState("rec");
    }
  });

  $("btnStop").addEventListener("click", function () {
    if (!rec) return;
    mark("fin");
    if (runningSince) { activeMs += performance.now() - runningSince; runningSince = 0; }
    clearInterval(timer);
    rec.stop();
  });

  function stamp(d) {
    var p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
  }
  function finish() {
    var base = "qupa-wasi_" + $("who").value + "_" + stamp(startedAt);
    var video = new Blob(chunks, { type: (mime || "video/webm").split(";")[0] });
    var info = {
      proyecto: "Q´UPA WASI",
      graba: $("who").value,
      inicio: startedAt.toISOString(),
      duracion_s: +(activeMs / 1000).toFixed(3),
      formato: mime,
      nota: "t = segundos dentro del video grabado (las pausas no cuentan).",
      eventos: marks
    };
    var a = $("lnkVideo"), b = $("lnkMarks");
    a.href = URL.createObjectURL(video); a.download = base + "." + ext;
    b.href = URL.createObjectURL(new Blob([JSON.stringify(info, null, 2)], { type: "application/json" }));
    b.download = base + "_tiempos.json";
    a.classList.remove("hidden"); b.classList.remove("hidden");
    a.click();
    setTimeout(function () { b.click(); }, 600);
    rec = null;
    setState("idle");
  }

  window.addEventListener("beforeunload", function (e) {
    if (rec) { e.preventDefault(); e.returnValue = ""; }
  });

  if (!navigator.mediaDevices || !window.MediaRecorder) {
    $("rec").innerHTML = '<span class="sub">Para grabar, abre esta página en Chrome o Edge.</span>';
  } else {
    setState("idle");
  }
  go(0);
})();
