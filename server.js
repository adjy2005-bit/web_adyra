const express = require('express');
const path = require('path');
const helmet = require('helmet'); // Keamanan HTTP Header
const cors = require('cors'); // Keamanan Lintas Domain
const rateLimit = require('express-rate-limit'); // Pencegahan DDoS / Spam Request

const app = express();
const PORT = process.env.PORT || 3000;

// --- 1. PENGATURAN KEAMANAN (SECURITY) ---
app.use(helmet()); // Mengamankan header aplikasi agar tidak mudah diretas
app.use(cors()); // Hanya mengizinkan akses dari domain tertentu (jika di-hosting)

// Membatasi maksimal 100 request per 15 menit dari 1 IP (Anti DDoS)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100,
    message: "Terlalu banyak permintaan dari IP ini, coba lagi nanti."
});
app.use('/api/', limiter); // Terapkan limitasi hanya pada API

// --- 2. PENYAJIAN FILE ---
app.use(express.static(path.join(__dirname, 'public')));

// --- 3. DATABASE PROJECT (10 Project) ---
const projects = [
    { 
        id: 1, title: "STiCA (Solder Tip Condition Analyzer)", date: "Mar 2026 - Nov 2026", 
        description: "Sistem Deteksi dan Klasifikasi Kondisi Tip Solder Berbasis YOLOv12 dan ResNet50 Menggunakan Analisis Citra dan Suhu. Solusi hardware-software terintegrasi untuk mendeteksi keausan alat secara presisi.", 
        tech: "Machine Learning, PCB Design, Computer Vision", 
        image: "stica.jpg"
    },
    { 
        id: 2, title: "Training Kit Mikrokontroller", date: "Jan 2026 - Jun 2026", 
        description: "Berkontribusi dalam pengembangan alat peraga (Training Kit) Mikrokontroler untuk media pembelajaran. Mengintegrasikan berbagai modul input/output standar industri.", 
        tech: "Project Management, Electrical Engineering", 
        image: "kit.jpg"
    },
    { 
        id: 3, title: "Animal Tracing System", date: "Jul 2025 - Des 2025", 
        description: "Sistem pelacakan hewan berbasis IoT yang dirancang untuk memonitor lokasi dan kondisi hewan secara nirkabel menggunakan mikrokontroler.", 
        tech: "Project Management, Electrical Wiring, IoT", 
        image: "animal1.jpg"
    },
    { 
        id: 4, title: "Solarix-SBX", date: "Jan 2025 - Jun 2025", 
        description: "Solusi energi terbarukan yang mengintegrasikan teknologi panel surya (Solar Panel) dengan sistem manajemen daya pintar untuk efisiensi distribusi.", 
        tech: "Electronics Hardware Design, Electrical Wiring", 
        image: "solar.jpg"
    },
    { 
        id: 5, title: "Buck Converter-Based Optimization", date: "Feb 2025 - Apr 2025", 
        description: "Optimalisasi Energi Terbarukan pada Pembangkit Listrik Komunitas. Merancang sistem menggunakan buck converter untuk menstabilkan dan memaksimalkan output daya.", 
        tech: "Electronics Engineering, Power Electronics", 
        image: "buck.jpg"
    },
    { 
        id: 6, title: "Smart Locker Using RFID", date: "Jul 2024 - Des 2024", 
        description: "Mengembangkan sistem keamanan loker pintar berbasis sensor RFID (Radio Frequency Identification) dan sistem pengunci elektromagnetik.", 
        tech: "Project Management, Electrical Wiring, Microcontrollers",
        image: "rfid.jpg" 
    },
    { 
        id: 7, title: "Epnix SBX (Hybrid Power System)", date: "Mei 2024 - Agt 2024", 
        description: "Inovasi Teknologi Sistem Pembangkit Listrik Hybrid (Wind-PV) yang terintegrasi dengan penguat sinyal, didesain khusus untuk masyarakat pesisir Indonesia.", 
        tech: "Electronics Hardware Design, Python, Renewable Energy",
        image: "epnix.jpg" 
    },
    { 
        id: 8, title: "Robot Line Follower", date: "Jan 2024 - Jun 2024", 
        description: "Mengembangkan robot pengikut garis berbasis digital menggunakan sensor inframerah presisi, mikrokontroler, dan sistem kendali motor DC.", 
        tech: "Python, AutoCAD, Robotics",
        image: "robot.jpg"
    },
    { 
        id: 9, title: "Analog Line Follower", date: "Agt 2023 - Des 2023", 
        description: "Mengembangkan robot pengikut garis berbasis analog tanpa mikrokontroler. Navigasi murni mengandalkan Operational Amplifier (Op-Amp) dan sensor cahaya.", 
        tech: "Project Management, Python, Analog Electronics",
        image: "robot.jpg"
    },
    { 
        id: 10, title: "IoT Hydroponic Water pH Monitoring", date: "2025", 
        description: "Sistem sensor IoT dan dashboard web otomatis untuk pemantauan pH air real-time pada tanaman hidroponik. Sistem ini telah dipatenkan resmi di DJKI (HAKI: EC002025212635).", 
        tech: "IoT, Web Dashboard, Hak Kekayaan Intelektual",
        image: "iot.jpg"
    }
];

// Endpoint API
app.get('/api/projects', (req, res) => {
    res.json(projects);
});

app.listen(PORT, () => {
    console.log(`Server aman berjalan di http://localhost:${PORT}`);
});