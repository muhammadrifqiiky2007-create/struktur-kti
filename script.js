/* ===== MATERI (tab + sub-tab + accordion) ===== */
const tabsEl = document.getElementById("tabs");
const panelEl = document.getElementById("materiPanel");
let aktifMateri = 0;
let aktifSub = 0;

function renderTabs() {
  tabsEl.innerHTML = "";
  MATERI.forEach((m, i) => {
    const b = document.createElement("button");
    b.className = "tab" + (i === aktifMateri ? " active" : "");
    b.textContent = m.tab;
    b.setAttribute("role", "tab");
    b.onclick = () => { aktifMateri = i; aktifSub = 0; renderTabs(); renderPanel(); };
    tabsEl.appendChild(b);
  });
}

function renderPanel() {
  const m = MATERI[aktifMateri];
  const k = m.kelompok[aktifSub];
  let html = `<h3>${m.judul}</h3><p>${m.ringkasan}</p>`;

  if (m.kelompok.length > 1) {
    html += `<div class="sub-tabs">` + m.kelompok.map((g, i) =>
      `<button class="sub-tab ${i === aktifSub ? "active" : ""}" data-i="${i}">${g.nama}</button>`
    ).join("") + `</div>`;
  }

  html += k.bagian.map(b =>
    `<details><summary>${b.judul}</summary><ul>${b.isi.map(x => `<li>${x}</li>`).join("")}</ul></details>`
  ).join("");
  html += `<div class="note">${k.catatan}</div>`;

  panelEl.innerHTML = html;
  panelEl.querySelectorAll(".sub-tab").forEach(btn => {
    btn.onclick = () => { aktifSub = Number(btn.dataset.i); renderPanel(); };
  });
}

/* ===== CHECKER ===== */
const jenisEl = document.getElementById("jenis");
const teksEl = document.getElementById("teks");
const hasilEl = document.getElementById("hasil");

Object.keys(CHECKER).forEach(key => {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = CHECKER[key].label;
  jenisEl.appendChild(opt);
});

function normalisasi(s) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ");
}

function periksa() {
  const teks = normalisasi(teksEl.value);
  if (teks.trim().length < 10) {
    hasilEl.innerHTML = `<div class="item bad"><span class="ic">!</span><div>Isi kerangka atau naskah terlebih dahulu (minimal beberapa kata).</div></div>`;
    return;
  }
  const aturan = CHECKER[jenisEl.value];
  const hasil = aturan.bagian.map(b => ({
    ...b,
    ada: b.kunci.some(k => teks.includes(normalisasi(k)))
  }));
  const ada = hasil.filter(h => h.ada).length;
  const persen = Math.round((ada / hasil.length) * 100);

  let ringkas = "Struktur sudah lengkap.";
  if (persen < 100) ringkas = persen >= 70 ? "Hampir lengkap, lengkapi bagian yang belum ada." : "Struktur masih banyak yang kurang.";

  hasilEl.innerHTML =
    `<div class="score">${aturan.label}: ${ada} dari ${hasil.length} bagian ditemukan (${persen}%)</div>` +
    `<div class="bar"><i style="width:${persen}%"></i></div>` +
    `<p>${ringkas}</p>` +
    hasil.map(h => h.ada
      ? `<div class="item ok"><span class="ic">&#10003;</span><div>${h.nama}</div></div>`
      : `<div class="item bad"><span class="ic">&#10007;</span><div>${h.nama}<small>${h.saran}</small></div></div>`
    ).join("") +
    `<div class="note">Catatan: checker mencocokkan kata kunci, jadi hasilnya indikasi awal. Kualitas isi tetap perlu diperiksa sendiri.</div>`;
}

document.getElementById("btnCek").onclick = periksa;
document.getElementById("btnContoh").onclick = () => { teksEl.value = CONTOH[jenisEl.value]; periksa(); };
document.getElementById("btnReset").onclick = () => { teksEl.value = ""; hasilEl.innerHTML = ""; };

/* ===== KUIS ===== */
const kuisEl = document.getElementById("kuisBox");
let idx = 0;
let skor = 0;
let urutan = [];

function mulaiKuis() {
  idx = 0; skor = 0;
  urutan = KUIS.map((_, i) => i).sort(() => Math.random() - 0.5);
  tampilSoal();
}

function tampilSoal() {
  const s = KUIS[urutan[idx]];
  kuisEl.innerHTML =
    `<div class="q-meta">Soal ${idx + 1} dari ${KUIS.length} | Skor: ${skor}</div>` +
    `<div class="q-text">${s.q}</div>` +
    s.o.map((t, i) => `<button class="opt" data-i="${i}">${String.fromCharCode(65 + i)}. ${t}</button>`).join("") +
    `<div id="fb"></div>`;
  kuisEl.querySelectorAll(".opt").forEach(b => b.onclick = () => jawab(Number(b.dataset.i)));
}

function jawab(pilihan) {
  const s = KUIS[urutan[idx]];
  const opts = kuisEl.querySelectorAll(".opt");
  opts.forEach((b, i) => {
    b.disabled = true;
    if (i === s.a) b.classList.add("correct");
    else if (i === pilihan) b.classList.add("wrong");
  });
  if (pilihan === s.a) skor++;
  const terakhir = idx === KUIS.length - 1;
  document.getElementById("fb").innerHTML =
    `<div class="explain"><b>${pilihan === s.a ? "Benar!" : "Kurang tepat."}</b> ${s.e}</div>` +
    `<button class="btn" id="lanjut">${terakhir ? "Lihat hasil" : "Soal berikutnya"}</button>`;
  document.getElementById("lanjut").onclick = () => {
    if (terakhir) hasilKuis(); else { idx++; tampilSoal(); }
  };
}

function hasilKuis() {
  const nilai = Math.round((skor / KUIS.length) * 100);
  let pesan = "Pelajari lagi ringkasan materi, lalu coba ulang.";
  if (nilai >= 80) pesan = "Sangat baik! Pemahamanmu kuat.";
  else if (nilai >= 60) pesan = "Cukup baik, tinggal sedikit lagi.";
  kuisEl.innerHTML =
    `<div class="final"><div class="q-meta">Hasil akhir</div><div class="big">${nilai}</div>` +
    `<p>Benar ${skor} dari ${KUIS.length} soal. ${pesan}</p>` +
    `<button class="btn" id="ulang">Ulangi kuis</button></div>`;
  document.getElementById("ulang").onclick = mulaiKuis;
}

/* ===== INISIALISASI ===== */
renderTabs();
renderPanel();
mulaiKuis();