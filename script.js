const themeSwitch = document.getElementById("theme-switch");
const masalah=document.getElementById("content-masalah")
const sumberm=document.getElementById("sumber-masalah")
const btn1masalah= document.getElementById("btn1_masalah")
const btn2masalah= document.getElementById("btn2_masalah")
let lightMode = localStorage.getItem("light-mode");
const card1 = document.querySelectorAll('.kartu1-container');
const card2 = document.querySelector('.kartu2-container');
const card3 = document.querySelector('.kartu3-container');
const alurSteps = document.querySelectorAll('[data-step]');
const contentAlur = document.getElementById("contentalur");
const penjelasanAlur = {

    1: "Pengguna membagi kebun menjadi beberapa zona berdasarkan jenis tanaman, memasangkan sensor yang dibutuhkan seperti soil moisture, TDS, dan pH, lalu menentukan set point kondisi ideal setiap tanaman.",

    2: "Sensor pada setiap zona membaca kondisi tanah dan nutrisi tanaman. Data tersebut dikirim ke ESP32 untuk dibandingkan dengan set point yang sudah ditentukan.",

    3: "ESP32 sebagai otak sistem mengirimkan perintah kepada pompa untuk menyalurkan air dan nutrisi menuju zona yang membutuhkan.",

    4: "Data kondisi setiap zona dikirim melalui Wi-Fi ke Firebase Realtime Database, kemudian ditampilkan melalui aplikasi agar pengguna dapat memantau kebunnya kapan saja."

};
const intiMasalah = document.querySelector(".inti-masalah");

function animasiMasalah(){
    intiMasalah.classList.remove("masalah-animasi");
    void intiMasalah.offsetWidth;
    intiMasalah.classList.add("masalah-animasi");
}

if (lightMode === "active") {
    document.body.classList.add("light-mode");
}

themeSwitch.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("light-mode", "active");
    } else {
        localStorage.setItem("light-mode", null);
    }
});

btn1masalah.addEventListener("click",balik)

btn2masalah.addEventListener("click",ganti)


function ganti(){
    masalah.innerText="Pada kebun konvensional, sekitar 30-70 persen nutrisi pupuk terbuang  sia-sia\n akibat  pencucian, aliran permukaan, dan penguapan sehingga penyerapan \n hara menjadi tidak optimal.";
    sumberm.innerText="Triana, A. N., Mursidi, Setyaaji, P. H., Kartika, J. M., & Andini, F. A. (2025). Optimalisasi\n kinerja irigasi bawah permukaan berpori pada budidaya tanaman tomat (Solanum lycop-\nersicum L.). TEKNOTAN: Jurnal Industri Teknologi Pertanian, 19(3), 209–218";
    animasiMasalah()
}

function balik(){
    masalah.innerText="Praktik penyiraman konvensional sering kali menyuplai air hingga 40 persen \n melebihi kebutuhan tanaman, sementara tanah yang padat  menurunkan daya \n serap air hingga 70-99 persen dan memicu busuk akar hingga gagal panen.";
    sumberm.innerText="Sumber : Effect of urban soil compaction on infiltration rate by: J.H. Gregory, M.D. Dukes,\n P.H. Jones, and G.L. Miller";
    animasiMasalah()
}


card1.forEach(card => {
    card.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
});

card2.addEventListener('click', function() {
    this.classList.toggle('flipped');
});

card3.addEventListener('click', function() {
    this.classList.toggle('flipped');
});


alurSteps.forEach(step => {
    step.addEventListener("click", function() {
        alurSteps.forEach(card => {
            card.classList.remove("active");
        });

        this.classList.add("active");
        const nomor = this.dataset.step;
        contentAlur.classList.remove("alur-animasi");
        void contentAlur.offsetWidth;
        contentAlur.innerText = penjelasanAlur[nomor];
        contentAlur.classList.add("alur-animasi");
    });
});

function showSidebar(){
    const sidebar= document.querySelector('.sidebar')
    sidebar.style.display='flex';
}
function hideSidebar(){
    const sidebar= document.querySelector('.sidebar')
    sidebar.style.display='none';
}