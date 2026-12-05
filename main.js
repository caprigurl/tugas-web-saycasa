// PENGATURAN: isi nomor WhatsApp (format 62812xxxxxxx) agar pesanan dikirim lewat WhatsApp.
// Biarkan kosong untuk memakai DM Instagram.
const WHATSAPP = "";
const INSTAGRAM = "say.casa";

const toggle = document.querySelector(".toggle");
const nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Tutup" : "Menu";
}
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const form = document.getElementById("form-pesan");
const hasil = document.getElementById("hasil");
const teks = document.getElementById("teks");
const status = document.getElementById("status");
const kirim = document.getElementById("kirim");

document.querySelectorAll("[data-product]").forEach(a =>
  a.addEventListener("click", () => { form.produk.value = a.dataset.product; hasil.hidden = true; }));

const t = new Date();
form.tanggal.min = new Date(t - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

if (WHATSAPP) {
  form.querySelector("[type=submit]").textContent = "Susun pesan";
  kirim.textContent = "Kirim lewat WhatsApp";
  document.querySelector(".steps").innerHTML =
    "<li>Pilih produk dan jumlahnya di formulir.</li><li>Tekan Susun pesan.</li><li>Kirim lewat WhatsApp. Harga dan jadwal dikonfirmasi di chat.</li>";
}

form.addEventListener("input", e => { if (e.target !== teks) hasil.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault();
  const tgl = new Date(form.tanggal.value + "T00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  teks.value = `Halo SayCASA! Saya mau pesan:\nProduk: ${form.produk.value}\nJumlah: ${form.jumlah.value}\nTanggal: ${tgl}\nNama: ${form.nama.value}` +
    (form.catatan.value.trim() ? `\nCatatan: ${form.catatan.value.trim()}` : "");
  hasil.hidden = false;
  if (WHATSAPP) {
    kirim.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(teks.value)}`;
    status.textContent = "Pesan siap dikirim.";
    return;
  }
  kirim.href = `https://ig.me/m/${INSTAGRAM}`;
  try {
    await navigator.clipboard.writeText(teks.value);
    status.textContent = "Pesan disalin. Buka Instagram, lalu tempel di DM.";
  } catch {
    teks.select();
    status.textContent = "Salin teks di bawah ini, lalu tempel di DM Instagram.";
  }
});
