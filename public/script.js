if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
  }
  
  const form = document.getElementById("absenForm");
  const tabelBody = document.querySelector("#tabel tbody");
  const logoutBtn = document.getElementById("logoutBtn");
  const filterNama = document.getElementById("filterNama");
  
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
  });
  
  let semuaData = [];
  
  async function loadData() {
    const res = await fetch("/api/absensi");
    const data = await res.json();
    semuaData = data;
    tampilkanTabel(data);
    isiDropdownNama(data);
    updateChart(data);
  }
  
  function tampilkanTabel(data) {
    tabelBody.innerHTML = "";
    data.forEach((d) => {
      const row = `<tr>
        <td>${d.nama}</td>
        <td>${d.status}</td>
        <td>${d.tanggal}</td>
      </tr>`;
      tabelBody.innerHTML += row;
    });
  }
  
  function isiDropdownNama(data) {
    const unikNama = [...new Set(data.map(d => d.nama))];
    filterNama.innerHTML = `<option value="">-- Semua Karyawan --</option>`;
    unikNama.forEach(nama => {
      const opt = document.createElement("option");
      opt.value = nama;
      opt.textContent = nama;
      filterNama.appendChild(opt);
    });
  }
  
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const status = document.getElementById("status").value;
    const tanggal = new Date().toLocaleDateString("id-ID");
  
    await fetch("/api/absensi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, status, tanggal }),
    });
  
    form.reset();
    loadData();
  });
  
  filterNama.addEventListener("change", () => {
    const selectedNama = filterNama.value;
    const dataFilter = selectedNama
      ? semuaData.filter((d) => d.nama === selectedNama)
      : semuaData;
    tampilkanTabel(dataFilter);
    updateChart(dataFilter);
  });
  
  loadData();
  