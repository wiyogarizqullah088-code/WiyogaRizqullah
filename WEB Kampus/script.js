const $ = id => document.getElementById(id);
// Data program studi: [kelompok, ikon, nama, deskripsi, prospek]
const prodi = [
['tek','💻','Sistem Informasi','Menghubungkan kebutuhan bisnis dengan teknologi.','Analis sistem, konsultan TI, analis data'],
['tek','🤖','Teknik Informatika','Membangun perangkat lunak dan sistem cerdas.','Programmer, pengembang web, insinyur AI'],
['eko','📈','Manajemen','Belajar memimpin usaha dan mengambil keputusan.','Manajer, wirausaha, pemasar digital'],
['eko','🧾','Akuntansi','Mengelola dan memeriksa laporan keuangan.','Akuntan, auditor, analis keuangan'],
['sos','🎙️','Ilmu Komunikasi','Menyampaikan pesan lewat berbagai media.','Humas, jurnalis, kreator konten'],
['sos','🗣️','Pendidikan Bahasa Inggris','Menjadi pengajar bahasa yang kreatif.','Guru, penerjemah, pengembang materi ajar']
];
// Kartu program studi dan filter
function tampil(f) {
$('kartu').innerHTML = prodi.map((p, i) => ({ p, i })).filter(({ p }) => f === 'semua' || p[0] === f).map(({ p, i }) => `
  <div class="col-sm-6 col-lg-4"><button class="card prodi h-100 w-100 text-start p-4" data-i="${i}" data-bs-toggle="modal" data-bs-target="#info">
    <span class="fs-1" aria-hidden="true">${p[1]}</span><span class="h4 d-block mt-3">${p[2]}</span><span>${p[3]}</span>
  </button></div>`).join('');
}
$('filter').onclick = e => {
const tombol = e.target.closest('[data-f]');
if (!tombol) return;
for (const b of $('filter').children) b.classList.toggle('active', b === tombol);
tampil(tombol.dataset.f);
};
$('kartu').onclick = e => {
const kartu = e.target.closest('[data-i]');
if (!kartu) return;
const p = prodi[kartu.dataset.i];
$('namaProdi').textContent = p[2];
$('prospek').textContent = 'Prospek karier: ' + p[4] + '.';
$('pilih').value = p[2];
};
$('pilih').innerHTML = '<option value="">Pilih program studi</option>' + prodi.map(p => `<option>${p[2]}</option>`).join('');
tampil('semua');
// Jendela gedung
let jendela = '';
[[200,190,7,2,34], [780,190,7,2,34], [465,135,8,3,37]].forEach(([x, y, kolom, baris, jarak]) => {
for (let i = 0; i < kolom; i++)
  for (let j = 0; j < baris; j++)
    jendela += `<rect x="${x + i * jarak}" y="${y + j * 36}" width="16" height="22" rx="8"/>`;
});
$('jendela').innerHTML = jendela;
// Hitung mundur pendaftaran
$('sisa').textContent = Math.max(0, Math.ceil((new Date('2027-03-31T23:59:59') - Date.now()) / 86400000));
// Angka berjalan saat terlihat di layar
const amati = new IntersectionObserver(daftar => daftar.forEach(d => {
if (!d.isIntersecting) return;
amati.unobserve(d.target);
const el = d.target, mulai = performance.now();
const jalan = t => {
  const k = Math.max(0, Math.min((t - mulai) / 1400, 1));
  el.textContent = Math.round(el.dataset.n * k).toLocaleString('id-ID') + (el.dataset.s || '');
  if (k < 1) requestAnimationFrame(jalan);
};
requestAnimationFrame(jalan);
}));
document.querySelectorAll('[data-n]').forEach(el => amati.observe(el));
// Formulir pendaftaran
$('formDaftar').onsubmit = e => {
e.preventDefault();
const form = e.target;
if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
bootstrap.Modal.getInstance($('daftar')).hide();
form.reset();
form.classList.remove('was-validated');
bootstrap.Toast.getOrCreateInstance($('toast')).show();
};
// Mode pagi / malam
function aturTema(mode) {
document.documentElement.dataset.bsTheme = mode;
$('tombolTema').textContent = mode === 'dark' ? '☀️ Pagi' : '🌙 Malam';
}
$('tombolTema').onclick = () => aturTema(document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark');
aturTema('light');