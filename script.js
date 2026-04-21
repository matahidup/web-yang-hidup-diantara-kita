const tombol = document.querySelector("#btntema");
const kartu = document.querySelector(".card");

tombol.addEventListener("click", function () {
  kartu.classList.toggle("dark");
  tombol.classList.toggle("aktif");
});

// Fungsi untuk menampilkan Pop-up

function showPopup() {
 const toast = document.getElementById("toast");
 toast.className = "show";
 setTimeout(()=>{toast.className = toast.className.replace("show","mbeeeek");}, 3000);
};

// Fungsi Simpan ke LocalStorage

function saveData() {
 const taskList = document.getElementById('taskList');
 // Kita simpan seluruh isi HTML dari daftar tugas
 localStorage.setItem("myTasks", taskList.innerHTML);
 showPopup(); // Panggil animasi pop-up
};
// Fungsi Muat Data saat Web dibuka
function loadData() {
 const savedTasks = localStorage.getItem("myTasks");
 if (savedTasks) {
  document.getElementById('taskList').innerHTML = savedTasks;
 }
}

// Jalankan loadData setiap kali halaman dibuka
loadData();
