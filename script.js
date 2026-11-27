// Mengambil elemen modal dari HTML
const modal = document.getElementById("projectModal");
const closeBtn = document.querySelector(".close-btn");

// Fungsi untuk menutup modal
function closeModal() {
    modal.classList.remove("show");
    setTimeout(() => { modal.style.display = "none"; }, 300); // Menunggu animasi selesai
}

closeBtn.onclick = closeModal;
window.onclick = function(event) {
    if (event.target == modal) closeModal(); // Tutup jika area luar modal diklik
}

// Mengambil data project dari API Server
fetch('/api/projects')
    .then(response => response.json())
    .then(projects => {
        const projectList = document.getElementById('project-list');
        
        projects.forEach(project => {
            // Membuat Card untuk ditampilkan di halaman depan
            const card = document.createElement('div');
            card.className = 'card';
            
            // Membuat cuplikan deskripsi agar tidak terlalu panjang di depan
            const shortDesc = project.description.length > 80 
                ? project.description.substring(0, 80) + "..." 
                : project.description;

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 10px;">${project.date}</p>
                <p>${shortDesc}</p>
                <span class="tech-tag">Lihat Detail &rarr;</span>
            `;
            
            // Menambahkan event klik pada masing-masing card
            card.addEventListener('click', () => {
                document.getElementById('modal-title').innerText = project.title;
                document.getElementById('modal-date').innerText = project.date;
                document.getElementById('modal-desc').innerText = project.description;
                document.getElementById('modal-tech-list').innerText = project.tech;
                
                // Logika memuat gambar
                const modalImg = document.getElementById('modal-img');
                if (project.image) {
                    modalImg.src = project.image;
                    modalImg.style.display = "block"; // Tampilkan jika ada gambar
                } else {
                    modalImg.style.display = "none"; // Sembunyikan jika tidak ada gambar
                }
                
                modal.style.display = "block";
                setTimeout(() => { modal.classList.add("show"); }, 10);
            });

            projectList.appendChild(card);
        });
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('project-list').innerHTML = '<p>Gagal memuat daftar project.</p>';
    });