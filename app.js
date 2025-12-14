let currentItem = {};

const qr = new Html5Qrcode("reader");
qr.start(
  { facingMode: "environment" },
  { fps: 10, qrbox: 250 },
  (text) => {
    const [code, name, group] = text.split("|");
    currentItem = { code, name, group };

    document.getElementById("code").innerText = code;
    document.getElementById("name").innerText = name;
    document.getElementById("group").innerText = group;
  }
);

function save() {
  const qty = document.getElementById("qty").value;
  if (!qty) return alert("تعداد وارد نشده");

  let data = JSON.parse(localStorage.getItem("inventory") || "[]");

  data.push({
    code: currentItem.code,
    name: currentItem.name,
    group: currentItem.group,
    qty: qty
  });

  localStorage.setItem("inventory", JSON.stringify(data));
  alert("ثبت شد");
  document.getElementById("qty").value = "";
}

function exportExcel() {
  const data = JSON.parse(localStorage.getItem("inventory") || "[]");
  if (data.length === 0) return alert("داده‌ای وجود ندارد");

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventory");
  XLSX.writeFile(wb, "inventory.xlsx");
}
