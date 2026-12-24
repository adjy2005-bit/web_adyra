document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. DATA PROJECT
    // ==========================================
    const projects = [
        { 
            id: 1, 
            title: "STiCA (Solder Tip Condition Analyzer)", 
            date: "Mar 2026 - Nov 2026", 
            description: "Mengembangkan solusi terintegrasi perangkat keras-perangkat lunak untuk mengotomatiskan pendeteksian dan klasifikasi kondisi tip solder. Sistem ini memanfaatkan kombinasi pemrosesan gambar dan analisis termal, yang didukung oleh YOLOv12 dan ResNet-50, guna memastikan kinerja penyolderan yang optimal serta pemeliharaan peralatan. Solusi hardware-software terintegrasi untuk mendeteksi keausan alat secara presisi.", 
            tech: "Machine Learning, PCB Design, AutoCad, Computer Vision", 
            video: "VID-20261029-WA0035(1).mp4", 
            docImage: "stica.jpg" 
        },
        { 
            id: 2, 
            title: "Training Kit Mikrokontroller", 
            date: "Jan 2026 - Jun 2026", 
            description: "Berperan dalam pengembangan Kit Pelatihan Mikrokontroler, yang dirancang untuk pembelajaran berbasis praktik dan aplikasi praktis. Tanggung jawab saya meliputi pengembangan skema elektronik untuk berbagai komponen, seperti penggerak motor, LED, tombol, dan sensor lainnya. Saya juga bertanggung jawab atas desain mekanis dan perangkat keras, termasuk tata letak fisik dan integrasi komponen elektronik ke dalam kit pelatihan. Proyek ini memberikan pengalaman langsung dalam perancangan rangkaian elektronik, pengembangan skema, integrasi perangkat keras, dan perancangan mekanik, sambil berfokus pada pembuatan platform yang praktis dan ramah pengguna untuk pembelajaran mikrokontroler.", 
            tech: "Easy EDA, PCB design, Electrical Engineering", 
            youtube: "XvuV0Kv8EN4", 
            docImage: "kit.jpg" 
        },
        { 
            id: 3, 
            title: "Animal Tracing System", 
            date: "Jul 2025 - Des 2025", 
            description: "Sistem Pelacakan Hewan, adalah solusi berbasis IoT yang dirancang untuk mendukung pengelolaan ternak yang lebih cerdas dan efisien. Sistem ini memungkinkan identifikasi dan pemantauan hewan secara real-time, sehingga pengguna dapat mengumpulkan dan mengelola data ternak dengan lebih akurat dan efisien. Melalui integrasi teknologi IoT, proyek ini menawarkan pendekatan yang andal untuk pelacakan ternak sekaligus mendukung pemantauan dan pengambilan keputusan yang lebih baik dalam pertanian modern. Proyek ini menunjukkan penerapan, IoT, identifikasi hewan, pemantauan secara real-time, dan pengelolaan data untuk meningkatkan efisiensi dan keandalan dalam pengelolaan ternak.", 
            tech: "Project Management, Electrical Wiring, IoT", 
            video: "System_v1.mp4", 
            docImage: "animal1.jpg" 
        },
        { 
            id: 4, 
            title: "Solarix-SBX", 
            date: "Jan 2025 - Jun 2025", 
            description: "Solarix-SBX adalah solusi energi terbarukan yang mengintegrasikan pembangkit listrik tenaga surya dengan teknologi penguat sinyal untuk mengatasi tantangan listrik dan komunikasi di daerah terpencil dan pesisir. Sistem ini memanfaatkan energi surya sebagai sumber daya yang berkelanjutan sekaligus mendukung konektivitas komunikasi melalui penguat sinyal. Solarix-SBX dirancang untuk memberikan solusi praktis dan ramah lingkungan bagi daerah-daerah dengan akses terbatas terhadap listrik dan infrastruktur komunikasi. Proyek ini menunjukkan integrasi energi terbarukan, sistem kelistrikan, dan teknologi komunikasi ke dalam solusi ringkas yang dapat mendukung masyarakat di daerah terpencil.", 
            tech: "Electronics Hardware Design, renewable energy, communication, Electrical Wiring", 
            youtube: "Vi9qS3ZRJVQ", 
            docImage: "solar.jpg" 
        },
        { 
            id: 5, 
            title: "Buck Converter-Based Optimization", 
            date: "Feb 2025 - Apr 2025", 
            description: "Optimalisasi Energi Terbarukan pada Pembangkit Listrik Komunitas. Merancang sistem menggunakan buck converter untuk menstabilkan dan memaksimalkan output daya.", 
            tech: "Electronics Engineering, PCB design, Power Electronics", 
            youtube: "7wkO85SdEWU", 
            docImage: "buck.jpg" 
        },
        { 
            id: 6, 
            title: "Smart Locker Using RFID", 
            date: "Jul 2024 - Des 2024", 
            description: "Saya telah mengembangkan sistem keamanan loker pintar berbasis RFID dengan menggunakan mikrokontroler, pembaca RFID, relai, dan kunci solenoida. Sistem ini dirancang untuk mengautentikasi pengguna melalui kartu RFID serta mengendalikan mekanisme penguncian secara otomatis. Proyek ini juga mencakup integrasi komponen elektronik dan pengembangan logika kontrol untuk memastikan akses yang aman dan andal. Saya turut berkontribusi dalam membuat skema kelistrikan dan melakukan pemasangan kabel untuk seluruh sistem.", 
            tech: "Project Management, IOT, Electrical Wiring, Microcontrollers", 
            youtube: "n-rWNjRYcwE", 
            docImage: "rfid.jpg" 
        },
        { 
            id: 7, 
            title: "Epnix SBX (Hybrid Power System)", 
            date: "Mei 2024 - Agt 2024", 
            description: "EPNIX SBX adalah inovasi energi terbarukan hibrida yang mengintegrasikan pembangkit listrik tenaga angin dan surya dengan sistem penguatan sinyal untuk mendukung kebutuhan komunikasi di komunitas pesisir. Sistem ini dirancang untuk menyediakan sumber energi yang lebih berkelanjutan dan andal dengan memanfaatkan dua sumber energi terbarukan, sehingga memungkinkan ketersediaan listrik yang berkelanjutan bagi sistem komunikasi di daerah-daerah dengan infrastruktur terbatas. Proyek ini menunjukkan integrasi energi terbarukan, sistem kelistrikan, dan teknologi komunikasi ke dalam solusi ramah lingkungan yang bertujuan meningkatkan akses energi dan konektivitas komunikasi bagi masyarakat pesisir di seluruh Indonesia.", 
            tech: "Electronics Hardware Design, Electrical wiring, Renewable Energy", 
            youtube: "MNzPvlMiYAg", 
            docImage: "epnix.jpg" 
        },
        { 
            id: 8, 
            title: "Robot Line Follower", 
            date: "Jan 2024 - Jun 2024", 
            description: "Mengembangkan robot pengikut garis digital dengan menggunakan sensor digital dan sistem kendali berbasis mikrokontroler. Merancang dan mengimplementasikan sistem kendali tersebut untuk meningkatkan akurasi pendeteksian garis dan pergerakan. Selain itu, mengimplementasikan robot pengikut garis digital tersebut pada perangkat keras untuk pengujian pada lintasan uji.", 
            tech: "Python, AutoCAD, Robotics", 
            youtube: "BBzcY3fbk08", 
            docImage: "robot.jpg" 
        },
        { 
            id: 9, 
            title: "Analog Line Follower", 
            date: "Agt 2023 - Des 2023", 
            description: "Mengembangkan robot pengikut garis berbasis analog yang mampu mendeteksi dan mengikuti jalur yang telah ditentukan sebelumnya. Proyek ini mencakup perancangan dan integrasi rangkaian elektronik, sensor, motor, serta mekanisme pengendalian. Berkontribusi dalam pembuatan PCB sensor untuk robot pengikut garis, serta menguji sensor tersebut melalui uji coba sederhana menggunakan motor dan penggerak motor.", 
            tech: "Project Management, Python, Analog Electronics", 
            youtube: "WcqLTjfSoM0", 
            docImage: "robot.jpg" 
        },
        { 
            id: 10, 
            title: "IoT Hydroponic Water pH Monitoring", 
            date: "2024", 
            description: "Sistem sensor IoT dan dashboard web otomatis untuk pemantauan pH air real-time pada tanaman hidroponik. Sistem ini telah dipatenkan resmi di DJKI (HAKI: EC002025212635).", 
            tech: "IoT, Web Dashboard, Hak Kekayaan Intelektual", 
            docImage: "iot.jpg" 
        },
        { 
            id: 11, 
            title: "FPGA-Based Efficient Goods Counting System", 
            date: "2024", 
            description: "Merancang dan mengimplementasikan sistem penghitung barang otomatis untuk skala industri menggunakan board FPGA (Cyclone V 5CEBA4F23C7) dan sensor Inframerah (IR). Sistem ini diprogram menggunakan bahasa VHDL pada software Altera Quartus II. Dilengkapi dengan logika sinkronisasi sinyal (Two-stage synchronizer) dan debouncing untuk mencegah perhitungan ganda, serta konversi BCD untuk menampilkan jumlah objek secara real-time pada 4-digit LED 7-segmen.", 
            tech: "VHDL, FPGA (Cyclone V), Altera Quartus II, Digital Logic, Hardware Programming", 
            video: "VID-20250107-WA0001.mp4",
            docImage: "fpga-project.jpg" 
        }
    ];

    // ==========================================
    // 2. LOGIKA POP-UP MODAL (Tutup Pop-up)
    // ==========================================
    const modal = document.getElementById("projectModal");
    const closeBtn = document.querySelector(".close-btn");

    if (modal && closeBtn) {
        closeBtn.onclick = () => {
            modal.classList.remove("show");
            setTimeout(() => { modal.style.display = "none"; }, 300);
        };
        window.onclick = (event) => {
            if (event.target == modal) {
                modal.classList.remove("show");
                setTimeout(() => { modal.style.display = "none"; }, 300);
            }
        };
    }

   // ==========================================
    // 3. RENDER DATA PROJECT & AUTOPLAY OBSERVER
    // ==========================================
    const projectList = document.getElementById('project-list');
    
    if (projectList) {
        projectList.innerHTML = ''; 
        
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'card reveal';
            const shortDesc = project.description.length > 80 ? project.description.substring(0, 80) + "..." : project.description;

            // Variabel Tag HTML untuk Media
            let thumbnailHTML = '';
            let modalMediaHTML = ''; 

            if (project.youtube) {
                // Iframe YouTube Autoplay (Ditambahkan "&enablejsapi=1" untuk mengaktifkan remot control)
                thumbnailHTML = `<iframe data-src="https://www.youtube.com/embed/${project.youtube}?autoplay=1&mute=1&loop=1&playlist=${project.youtube}&controls=0&enablejsapi=1" class="project-thumbnail lazy-media" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
                modalMediaHTML = `<iframe src="https://www.youtube.com/embed/${project.youtube}" class="modal-primary-media" frameborder="0" allowfullscreen></iframe>`;
            } else if (project.video) {
                // Video MP4 Lokal Autoplay
                thumbnailHTML = `<video data-src="${project.video}" class="project-thumbnail lazy-media" muted loop playsinline></video>`;
                modalMediaHTML = `<video src="${project.video}" class="modal-primary-media" controls playsinline></video>`;
            } else if (project.image || project.docImage) {
                // Jika hanya ada foto
                const imgSource = project.image ? project.image : project.docImage;
                thumbnailHTML = `<img src="${imgSource}" alt="${project.title}" class="project-thumbnail">`;
                modalMediaHTML = `<img src="${imgSource}" alt="${project.title}" class="modal-primary-media">`;
            }

            // Menyusun isi Card
            card.innerHTML = `
                ${thumbnailHTML}
                <h3>${project.title}</h3>
                <p style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 10px;">${project.date}</p>
                <p>${shortDesc}</p>
                <span class="tech-tag">Lihat Detail &rarr;</span>
            `;
            
            // Event klik Card untuk memunculkan Modal
            card.addEventListener('click', () => {
                document.getElementById('modal-title').innerText = project.title;
                document.getElementById('modal-date').innerText = project.date;
                document.getElementById('modal-desc').innerText = project.description;
                document.getElementById('modal-tech-list').innerText = project.tech;
                
                // Set Media Utama di Modal
                const mediaContainer = document.getElementById('modal-primary-media-container');
                if(mediaContainer) {
                    mediaContainer.innerHTML = modalMediaHTML;
                }
                
                // Set Foto Dokumentasi Tambahan di Bawah
                const modalImg = document.getElementById('modal-img');
                if (project.docImage && modalImg) {
                    modalImg.src = project.docImage;
                    modalImg.style.display = "block";
                } else if (modalImg) {
                    modalImg.style.display = "none";
                }
                
                // Tampilkan Modal
                if (modal) {
                    modal.style.display = "block";
                    setTimeout(() => { modal.classList.add("show"); }, 10);
                }
            });
            projectList.appendChild(card);
        });

        // Sensor Autoplay Pro Max (Menggunakan Remote API YouTube untuk Play/Pause)
        const mediaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const media = entry.target;
                
                if (entry.isIntersecting) {
                    // === JIKA KOTAK MASUK LAYAR ===
                    // 1. Load sumber video jika belum di-load sama sekali
                    if (!media.getAttribute('src')) {
                        media.setAttribute('src', media.getAttribute('data-src')); 
                    }
                    
                    // 2. Putar Video
                    if (media.tagName === 'VIDEO') {
                        media.play(); 
                    } else if (media.tagName === 'IFRAME') {
                        // Tembakkan sinyal 'Play' ke YouTube API tanpa reload
                        media.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
                    }
                } else {
                    // === JIKA KOTAK KELUAR LAYAR ===
                    // JANGAN hapus src-nya! Cukup tekan tombol 'Pause' agar tidak capek loading ulang
                    if (media.tagName === 'VIDEO') {
                        media.pause(); 
                    } else if (media.tagName === 'IFRAME') {
                        // Tembakkan sinyal 'Pause' ke YouTube API
                        media.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
                    }
                }
            });
        }, { rootMargin: "200px 0px", threshold: 0.1 }); 
        // rootMargin 200px berfungsi memuat video sesaat sebelum kotaknya benar-benar muncul di layar

        document.querySelectorAll('.lazy-media').forEach(media => {
            mediaObserver.observe(media);
        });
    }

    // ==========================================
    // 4. EFEK KURSOR CAHAYA (GLOW)
    // ==========================================
    const cursorGlow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        if (cursorGlow) {
            requestAnimationFrame(() => {
                cursorGlow.style.left = e.clientX + 'px';
                cursorGlow.style.top = e.clientY + 'px';
            });
        }
    });
    document.addEventListener('mousedown', () => {
        if (cursorGlow) {
            cursorGlow.style.width = '200px';
            cursorGlow.style.height = '200px';
        }
    });
    document.addEventListener('mouseup', () => {
        if (cursorGlow) {
            cursorGlow.style.width = '300px';
            cursorGlow.style.height = '300px';
        }
    });

    // ==========================================
    // 5. EFEK KURSOR LISTRIK (SPARKS)
    // ==========================================
    const cursorMain = document.getElementById('cursor-main');
    const sparkContainer = document.getElementById('spark-container');
    let idleTimeout;

    document.addEventListener('mousemove', (e) => {
        if (cursorMain) {
            cursorMain.style.left = e.clientX + 'px';
            cursorMain.style.top = e.clientY + 'px';
            cursorMain.classList.remove('idle-cursor');
        }

        createSpark(e.clientX, e.clientY);

        clearTimeout(idleTimeout);
        idleTimeout = setTimeout(() => {
            if (cursorMain) cursorMain.classList.add('idle-cursor');
        }, 150);
    });

    function createSpark(x, y) {
        if(!sparkContainer) return;
        const spark = document.createElement('div');
        spark.className = 'spark';
        const offsetX = (Math.random() - 0.5) * 12;
        const offsetY = (Math.random() - 0.5) * 12;
        spark.style.left = (x + offsetX) + 'px';
        spark.style.top = (y + offsetY) + 'px';
        spark.style.transform = `rotate(${Math.random() * 360}deg)`;
        sparkContainer.appendChild(spark);
        
        setTimeout(() => { spark.remove(); }, 300);
    }

    // ==========================================
    // 6. ANIMASI SCROLL REVEAL (MUNCUL HALUS)
    // ==========================================
    function revealElements() {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', revealElements);
    
    // Panggil satu kali di awal agar elemen di atas langsung muncul tanpa perlu scroll
    revealElements();
});
// ==========================================
// 7. LIGHTBOX MODAL GAMBAR SERTIFIKAT
// ==========================================
function openCertModal(imgSrc, title) {
    const certModal = document.getElementById('certModal');
    const certImg = document.getElementById('cert-modal-img');
    const certTitle = document.getElementById('cert-modal-title');

    if (certModal && certImg && certTitle) {
        certImg.src = imgSrc;
        certTitle.innerText = title;
        certModal.style.display = 'block';
        setTimeout(() => { certModal.classList.add('show'); }, 10);
    }
}

function closeCertModal() {
    const certModal = document.getElementById('certModal');
    if (certModal) {
        certModal.classList.remove('show');
        setTimeout(() => { certModal.style.display = 'none'; }, 300);
    }
}

window.addEventListener('click', (event) => {
    const certModal = document.getElementById('certModal');
    if (event.target === certModal) {
        closeCertModal();
    }
});
