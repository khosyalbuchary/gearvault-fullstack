// 1. Manipulasi variabel & tipe data (Array of Object data dummy GearVault)
let gearCollection = [
  {
    id: 1,
    itemName: "Keychron K2 Pro Mechanical",
    brand: "Keychron",
    category: "Keyboard",
    price: 1450000,
    status: "Dimiliki",
  },
  {
    id: 2,
    itemName: "WH-1000XM5 Wireless",
    brand: "Sony",
    category: "Audio",
    price: 4200000,
    status: "Dimiliki",
  },
  {
    id: 3,
    itemName: "Air Jordan 1 Low OG",
    brand: "Nike",
    category: "Sneakers",
    price: 2199000,
    status: "Wishlist",
  },
  {
    id: 4,
    itemName: "Logitech MX Master 3S",
    brand: "Logitech",
    category: "Mouse",
    price: 1580000,
    status: "Dimiliki",
  },
];

let activeFilter = "Semua";

// Helper format Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// 2. Function pemrosesan data (menghitung statistik & total nilai aset)
function hitungRingkasan(data) {
  let totalItem = data.length;
  let dimiliki = 0;
  let wishlist = 0;
  let totalNilaiDimiliki = 0;

  data.forEach(function (item) {
    if (item.status === "Dimiliki") {
      dimiliki++;
      totalNilaiDimiliki += item.price;
    } else {
      wishlist++;
    }
  });

  $("#statTotal").text(totalItem + " Gear");
  $("#statOwned").text(dimiliki + " Item");
  $("#statWishlist").text(wishlist + " Item");
  $("#statValue").text(formatRupiah(totalNilaiDimiliki));
}

// 3. Struktur kendali (percabangan & perulangan) untuk render dinamis ke DOM
function renderGearTable() {
  hitungRingkasan(gearCollection);

  // Percabangan filter data
  const filteredData =
    activeFilter === "Semua"
      ? gearCollection
      : gearCollection.filter((item) => item.status === activeFilter);

  const $tbody = $("#gearTableBody");
  $tbody.empty();

  if (filteredData.length === 0) {
    $tbody.append(`
      <tr>
        <td colspan="7" class="py-8 text-center text-sm text-zinc-400">
          Belum ada data gear pada kategori filter "${activeFilter}".
        </td>
      </tr>
    `);
    return;
  }

  // Perulangan untuk membentuk baris tabel
  filteredData.forEach(function (item, index) {
    const isOwned = item.status === "Dimiliki";
    const badgeClass = isOwned
      ? "bg-emerald-50 text-emerald-700"
      : "bg-amber-50 text-amber-800";

    const rowHtml = `
      <tr class="hover:bg-stone-50 transition">
        <td class="py-3.5 px-4 text-zinc-500">${index + 1}</td>
        <td class="py-3.5 px-4 font-semibold text-zinc-900">${item.itemName}</td>
        <td class="py-3.5 px-4 text-zinc-600">${item.brand}</td>
        <td class="py-3.5 px-4">
          <span class="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 text-xs font-semibold">${item.category}</span>
        </td>
        <td class="py-3.5 px-4 font-medium">${item.price.toLocaleString("id-ID")}</td>
        <td class="py-3.5 px-4">
          <button type="button" data-id="${item.id}" title="Klik untuk ubah status"
            class="btn-toggle-status px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition hover:opacity-80 ${badgeClass}">
            ${item.status}
          </button>
        </td>
        <td class="py-3.5 px-4 text-right space-x-1.5">
          <a href="detail.html" class="inline-block px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-semibold hover:bg-zinc-100 transition">Detail</a>
          <button type="button" data-id="${item.id}"
            class="btn-delete px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50 transition cursor-pointer">
            Hapus
          </button>
        </td>
      </tr>
    `;
    $tbody.append(rowHtml);
  });
}

// Helper notifikasi elegan dengan jQuery fadeIn / fadeOut
function showToast(pesan, isError = false) {
  const $toast = $("#toastAlert");
  $toast
    .removeClass("bg-zinc-900 bg-rose-600")
    .addClass(isError ? "bg-rose-600" : "bg-zinc-900")
    .text(pesan)
    .stop(true, true)
    .fadeIn(220)
    .delay(2200)
    .fadeOut(300);
}

// 4. Event Handling & Animasi dengan jQuery
$(document).ready(function () {
  // Render awal saat halaman dibuka
  renderGearTable();

  // Animasi slideToggle() untuk buka/tutup form tambah cepat
  $("#btnToggleForm").on("click", function () {
    $("#quickAddPanel").slideToggle(260);
  });

  $("#btnCancelForm").on("click", function () {
    $("#quickAddPanel").slideUp(220);
  });

  // Event handler filter status
  $(".filter-btn").on("click", function () {
    $(".filter-btn")
      .removeClass("bg-zinc-900 text-white")
      .addClass("bg-zinc-100 text-zinc-600 hover:bg-zinc-200");

    $(this)
      .removeClass("bg-zinc-100 text-zinc-600 hover:bg-zinc-200")
      .addClass("bg-zinc-900 text-white");

    activeFilter = $(this).data("filter");
    renderGearTable();
  });

  // Validasi sederhana & Tambah Data via Form Submit
  $("#quickAddForm").on("submit", function (e) {
    e.preventDefault();

    const itemName = $("#inputName").val().trim();
    const brand = $("#inputBrand").val().trim();
    const category = $("#inputCategory").val();
    const price = Number($("#inputPrice").val());
    const status = $("#inputStatus").val();

    if (!itemName || !brand || !category || price <= 0) {
      showToast("Harap lengkapi semua field dan isi harga dengan benar!", true);
      return;
    }

    const newItem = {
      id: Date.now(),
      itemName,
      brand,
      category,
      price,
      status,
    };

    gearCollection.unshift(newItem);
    renderGearTable();

    // Reset form & tutup panel
    this.reset();
    $("#quickAddPanel").slideUp(220);
    showToast(`"${itemName}" berhasil ditambahkan ke GearVault!`);
  });

  // Event delegation untuk hapus item
  $("#gearTableBody").on("click", ".btn-delete", function () {
    const id = Number($(this).data("id"));
    const target = gearCollection.find((g) => g.id === id);

    gearCollection = gearCollection.filter((g) => g.id !== id);
    renderGearTable();
    showToast(`"${target ? target.itemName : "Item"}" dihapus dari daftar.`);
  });

  // Event delegation untuk toggle status Dimiliki <-> Wishlist
  $("#gearTableBody").on("click", ".btn-toggle-status", function () {
    const id = Number($(this).data("id"));
    gearCollection = gearCollection.map((g) => {
      if (g.id === id) {
        return {
          ...g,
          status: g.status === "Dimiliki" ? "Wishlist" : "Dimiliki",
        };
      }
      return g;
    });
    renderGearTable();
    showToast("Status kepemilikan berhasil diperbarui.");
  });
});