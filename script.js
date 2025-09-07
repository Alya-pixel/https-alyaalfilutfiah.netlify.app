function filterHari() {
  const hari = document.getElementById("hari").value;
  const rows = document.querySelectorAll("#jadwalTable tbody tr");

  rows.forEach((row) => {
    // Jangan sembunyikan baris istirahat
    if (row.classList.contains("istirahat")) {
      row.style.display = "";
      return;
    }

    if (hari === "all" || row.dataset.hari === hari) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}
