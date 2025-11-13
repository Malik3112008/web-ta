// components/AbsensiSholatModern.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { Users, Calendar, Clock, BookOpen, BarChart3, Menu, X, Search, Plus, Edit2, Trash2, Download, TrendingUp, Award, CheckCircle, XCircle, Filter, RefreshCw, Settings, Bell, Sun, SunMedium, SunDim, LogOut, Home, ChevronDown, Mail, Phone, MapPin, Star } from 'lucide-react';

// Interface types
interface Jurusan {
  kode: string;
  nama: string;
  color: string;
  day: number;
}
interface JadwalSholat {
  id: number;
  nama_sholat: string;
  waktu_mulai: string;
  waktu_selesai: string;
  hari: number[];
  jurusan: string;
  kelas: string;
}
interface Siswa {
  id_siswa: number;
  nis: string;
  nama_siswa: string;
  jenis_kelamin: string;
  kelas: string;
  jurusan: string;
  id_kelas: number;
}
interface Absensi {
  id_absen: number;
  id_siswa: number;
  id_sholat: number;
  status: string;
  deskripsi: string;
  created_at: string;
}
interface SesiSholat {
  id_sholat: number;
  nama_sholat: string;
  waktu_mulai: string;
  waktu_selesai: string;
  tanggal: string;
  jurusan: string;
}
interface FormData {
  id?: number;
  nama_sholat?: string;
  waktu_mulai?: string;
  waktu_selesai?: string;
  hari?: number[];
  jurusan?: string;
  kelas?: string;
  nis?: string;
  nama_siswa?: string;
  jenis_kelamin?: string;
  kelas_siswa?: string;
  status?: string;
  deskripsi?: string;
  id_siswa?: number;
  id_sholat?: number;
}

export default function AbsensiSholatModern() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'app'>('landing');
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'jadwal' | 'siswa' | 'absensi' | 'laporan'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'jadwal' | 'siswa' | 'sesi' | 'absensi' | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [filterKelas, setFilterKelas] = useState('all');
  const [filterJurusan, setFilterJurusan] = useState('all');
  const [showUserMenu, setShowUserMenu] = useState(false);
  // Login state
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [userInfo, setUserInfo] = useState({ name: 'Admin', role: 'Administrator' });

  const jurusanList: Jurusan[] = [
    { kode: 'RPL', nama: 'Rekayasa Perangkat Lunak', color: 'from-blue-500 to-blue-600', day: 1 },
    { kode: 'TKJ', nama: 'Teknik Komputer & Jaringan', color: 'from-green-500 to-green-600', day: 2 },
    { kode: 'DKV', nama: 'Desain Komunikasi Visual', color: 'from-purple-500 to-purple-600', day: 3 },
    { kode: 'ANI', nama: 'Animasi', color: 'from-pink-500 to-pink-600', day: 4 },
    { kode: 'BRC', nama: 'Broadcasting', color: 'from-orange-500 to-orange-600', day: 5 },
    { kode: 'MT', nama: 'Mekatronika', color: 'from-red-500 to-red-600', day: 6 },
    { kode: 'AV', nama: 'Audio Video', color: 'from-indigo-500 to-indigo-600', day: 0 },
    { kode: 'EI', nama: 'Elektronika Industri', color: 'from-teal-500 to-teal-600', day: 1 }
  ];

  const getJurusanHariIni = (): Jurusan => {
    const today = new Date().getDay();
    const jurusan = jurusanList.find(j => j.day === today);
    return jurusan || jurusanList[0];
  };

  const jurusanHariIni = getJurusanHariIni();

  const generateSiswaData = (): Siswa[] => {
    const data: Siswa[] = [];
    let id = 1;
    jurusanList.forEach(jurusan => {
      for (let kelas = 10; kelas <= 12; kelas++) {
        for (let i = 1; i <= 33; i++) {
          data.push({
            id_siswa: id++,
            nis: `${2020 + (12 - kelas)}${jurusan.kode}${String(i).padStart(3, '0')}`,
            nama_siswa: `Siswa ${jurusan.kode} ${i}`,
            jenis_kelamin: i % 2 === 0 ? 'Laki-laki' : 'Perempuan',
            kelas: `${kelas} ${jurusan.kode}`,
            jurusan: jurusan.kode,
            id_kelas: id
          });
        }
      }
    });
    return data;
  };

  const [siswaData, setSiswaData] = useState<Siswa[]>(generateSiswaData());

  const [jadwalSholat, setJadwalSholat] = useState<JadwalSholat[]>([
    { id: 1, nama_sholat: 'Dhuha', waktu_mulai: '07:00', waktu_selesai: '08:00', hari: [1, 2, 3, 4, 5], jurusan: 'all', kelas: '10,11' },
    { id: 2, nama_sholat: 'Dhuhr', waktu_mulai: '12:00', waktu_selesai: '13:00', hari: [1, 2, 3, 4, 5], jurusan: 'all', kelas: '10,11' },
    { id: 3, nama_sholat: 'Jumat', waktu_mulai: '12:00', waktu_selesai: '13:00', hari: [5], jurusan: 'all', kelas: '10,11' }
  ]);

  const generateAbsensiHariIni = (): Absensi[] => {
    const siswaJurusanHariIni = siswaData.filter(s => s.jurusan === jurusanHariIni.kode);
    return siswaJurusanHariIni.map((siswa, idx) => ({
      id_absen: idx + 1,
      id_siswa: siswa.id_siswa,
      id_sholat: 1,
      status: Math.random() > 0.15 ? 'Hadir' : (Math.random() > 0.5 ? 'Izin' : 'Sakit'),
      deskripsi: '',
      created_at: new Date().toISOString()
    }));
  };

  const [absensiData, setAbsensiData] = useState<Absensi[]>(generateAbsensiHariIni());

  const [formData, setFormData] = useState<FormData>({});

  const siswaJurusanHariIni = siswaData.filter(s => s.jurusan === jurusanHariIni.kode);
  const totalSiswaHariIni = siswaJurusanHariIni.length;
  const totalHadirHariIni = absensiData.filter(a => a.status === 'Hadir').length;
  const totalIzinHariIni = absensiData.filter(a => a.status === 'Izin').length;
  const totalSakitHariIni = absensiData.filter(a => a.status === 'Sakit').length;
  const persentaseKehadiran = totalSiswaHariIni > 0 ? ((totalHadirHariIni / totalSiswaHariIni) * 100).toFixed(1) : 0;

  const getJadwalTerdekat = (): JadwalSholat | null => {
    const now = new Date();
    const currentDay = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const jadwalHariIni = jadwalSholat.filter(j => j.hari.includes(currentDay));
    const jadwalKelas1011 = jadwalHariIni.filter(j => {
      const kelasArray = j.kelas.split(',').map(k => k.trim());
      return kelasArray.includes('10') || kelasArray.includes('11');
    });

    jadwalKelas1011.sort((a, b) => {
      const [jamA, menitA] = a.waktu_mulai.split(':').map(Number);
      const [jamB, menitB] = b.waktu_mulai.split(':').map(Number);
      return (jamA * 60 + menitA) - (jamB * 60 + menitB);
    });

    const jadwalTerdekat = jadwalKelas1011.find(j => {
      const [jam, menit] = j.waktu_mulai.split(':').map(Number);
      const waktuMulai = jam * 60 + menit;
      return waktuMulai <= currentTime;
    });
    return jadwalTerdekat || null;
  };

  const jadwalTerdekat = getJadwalTerdekat();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username && loginData.password) {
      setCurrentView('app');
    }
  };

  const handleLogout = () => {
    setCurrentView('landing');
    setShowUserMenu(false);
  };

  const handleOpenModal = (type: 'jadwal' | 'siswa' | 'sesi' | 'absensi', item: any = null) => {
    setModalType(type);
    setSelectedItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setFormData({});
  };

  const handleSave = () => {
    if (modalType === 'jadwal') {
      if (selectedItem) {
        setJadwalSholat(jadwalSholat.map(j => j.id === selectedItem.id ? { ...formData as JadwalSholat, id: selectedItem.id } : j));
      } else {
        const newId = Math.max(...jadwalSholat.map(j => j.id), 0) + 1;
        setJadwalSholat([...jadwalSholat, { ...formData as JadwalSholat, id: newId }]);
      }
    } else if (modalType === 'siswa') {
      if (selectedItem) {
        setSiswaData(siswaData.map(s => s.id_siswa === selectedItem.id_siswa ? { ...formData as Siswa, id_siswa: selectedItem.id_siswa } : s));
      } else {
        setSiswaData([...siswaData, { ...formData as Siswa, id_siswa: siswaData.length + 1 }]);
      }
    } else if (modalType === 'absensi') {
      const existingAbsen = absensiData.find(a => a.id_siswa === (formData as Absensi).id_siswa);
      if (existingAbsen) {
        setAbsensiData(absensiData.map(a => a.id_siswa === (formData as Absensi).id_siswa ? { ...a, status: (formData as Absensi).status || '', deskripsi: (formData as Absensi).deskripsi || '' } : a));
      } else {
        const newAbsen: Absensi = { 
          id_absen: absensiData.length + 1,
          id_siswa: (formData as Absensi).id_siswa || 0,
          id_sholat: (formData as Absensi).id_sholat || 1,
          status: (formData as Absensi).status || 'Hadir',
          deskripsi: (formData as Absensi).deskripsi || '',
          created_at: new Date().toISOString()
        };
        setAbsensiData([...absensiData, newAbsen]);
      }
    }
    handleCloseModal();
  };

  const handleDelete = (type: 'jadwal' | 'siswa' | 'sesi', id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      if (type === 'jadwal') {
        setJadwalSholat(jadwalSholat.filter(j => j.id !== id));
      } else if (type === 'siswa') {
        setSiswaData(siswaData.filter(s => s.id_siswa !== id));
      }
    }
  };

  // Landing Page
  const renderLandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Navbar Landing */}
      <nav className="fixed w-full bg-white bg-opacity-10 backdrop-blur-lg z-50 border-b border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Absensi Sholat</h1>
                <p className="text-xs text-blue-200">SMKN 2 Singosari</p>
              </div>
            </div>
            <button 
              onClick={() => setCurrentView('login')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition transform"
            >
              Login
            </button>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <div className="inline-block bg-blue-500 bg-opacity-20 backdrop-blur-lg px-4 py-2 rounded-full border border-blue-400 border-opacity-30">
                <span className="text-blue-200 text-sm font-semibold">✨ Sistem Terbaru 2025</span>
              </div>
              <h1 className="text-6xl font-bold leading-tight">
                Sistem Absensi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Sholat Digital</span>
              </h1>
              <p className="text-xl text-blue-200 leading-relaxed">
                Memudahkan monitoring dan pengelolaan kehadiran sholat siswa dengan teknologi modern dan efisien
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setCurrentView('login')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition transform"
                >
                  Mulai Sekarang
                </button>
                <button className="bg-white bg-opacity-10 backdrop-blur-lg text-white px-10 py-4 rounded-xl font-semibold text-lg border-2 border-white border-opacity-30 hover:bg-opacity-20 transition">
                  Pelajari Lebih Lanjut
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 border border-white border-opacity-20 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white bg-opacity-10 p-4 rounded-xl">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                    <div>
                      <p className="text-white font-semibold">Real-time Monitoring</p>
                      <p className="text-blue-200 text-sm">Pantau kehadiran langsung</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white bg-opacity-10 p-4 rounded-xl">
                    <BarChart3 className="w-8 h-8 text-purple-400" />
                    <div>
                      <p className="text-white font-semibold">Laporan Otomatis</p>
                      <p className="text-blue-200 text-sm">Data statistik lengkap</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white bg-opacity-10 p-4 rounded-xl">
                    <Calendar className="w-8 h-8 text-orange-400" />
                    <div>
                      <p className="text-white font-semibold">Manajemen Jadwal</p>
                      <p className="text-blue-200 text-sm">Atur jadwal dengan mudah</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Features Section */}
      <div className="py-20 px-6 bg-white bg-opacity-5 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Fitur Unggulan</h2>
            <p className="text-blue-200 text-lg">Sistem yang dirancang untuk kemudahan dan efisiensi</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'Manajemen Siswa', desc: 'Kelola data siswa dengan sistem yang terorganisir per jurusan' },
              { icon: Clock, title: 'Jadwal Fleksibel', desc: 'Atur jadwal sholat sesuai kebutuhan sekolah' },
              { icon: TrendingUp, title: 'Statistik Detail', desc: 'Analisis kehadiran dengan grafik dan laporan lengkap' },
              { icon: Award, title: 'Sistem Poin', desc: 'Catat prestasi kehadiran siswa' },
              { icon: Download, title: 'Export Data', desc: 'Unduh laporan dalam format Excel' },
              { icon: Bell, title: 'Notifikasi', desc: 'Pengingat otomatis untuk waktu sholat' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
                <feature.icon className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-blue-200">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white border-opacity-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Absensi Sholat</h3>
                  <p className="text-xs text-blue-200">SMKN 2 Singosari</p>
                </div>
              </div>
              <p className="text-blue-200 text-sm">Sistem digital untuk monitoring kehadiran sholat siswa</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Kontak</h4>
              <div className="space-y-2 text-blue-200 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Jl. Raya Singosari, Malang</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(0341) 123456</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@smkn2singosari.sch.id</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Jurusan</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li>Rekayasa Perangkat Lunak</li>
                <li>Teknik Komputer & Jaringan</li>
                <li>Desain Komunikasi Visual</li>
                <li>Animasi</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Link Cepat</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li><button className="hover:text-white transition">Tentang Kami</button></li>
                <li><button className="hover:text-white transition">Panduan</button></li>
                <li><button className="hover:text-white transition">FAQ</button></li>
                <li><button onClick={() => setCurrentView('login')} className="hover:text-white transition">Login</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white border-opacity-10 text-center text-blue-200 text-sm">
            <p>&copy; 2025 SMKN 2 Singosari. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );

  // Login Page
  const renderLoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <button 
            onClick={() => setCurrentView('landing')}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition mb-6"
          >
            <X className="w-5 h-5" />
            Kembali
          </button>
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Selamat Datang</h2>
          <p className="text-blue-200">Masuk ke Sistem Absensi Sholat</p>
        </div>
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-20">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-white font-medium mb-2">Username</label>
              <input
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                className="w-full px-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Masukkan username"
                required
              />
            </div>
            <div>
              <label className="block text-white font-medium mb-2">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full px-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Masukkan password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition transform"
            >
              Login
            </button>
          </form>
          <div className="mt-6 text-center">
            <a href="#" className="text-blue-300 hover:text-white text-sm">Lupa password?</a>
          </div>
        </div>
        <div className="mt-8 text-center text-blue-200 text-sm">
          <p>Demo: username dan password bebas</p>
        </div>
      </div>
    </div>
  );

  // Dashboard
  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard Absensi Sholat</h1>
            <p className="text-blue-100 text-lg">SMKN 2 Singosari - {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <Bell className="w-12 h-12 text-white opacity-80" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Siswa</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{siswaData.length}</p>
            </div>
            <Users className="w-12 h-12 text-blue-500 opacity-80" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500 hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Hadir Hari Ini</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{totalHadirHariIni}</p>
              <p className="text-xs text-green-500 mt-1">Dari {totalSiswaHariIni} siswa</p>
            </div>
            <CheckCircle className="w-12 h-12 text-green-500 opacity-80" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-yellow-500 hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Izin / Sakit</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{totalIzinHariIni + totalSakitHariIni}</p>
              <p className="text-xs text-gray-400 mt-1">{totalIzinHariIni} Izin, {totalSakitHariIni} Sakit</p>
            </div>
            <Clock className="w-12 h-12 text-yellow-500 opacity-80" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500 hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Persentase Kehadiran</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">{persentaseKehadiran}%</p>
              <p className="text-xs text-gray-400 mt-1">Target: 85%</p>
            </div>
            <TrendingUp className="w-12 h-12 text-purple-500 opacity-80" />
          </div>
        </div>
      </div>
      {jadwalTerdekat && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-600" />
            Jadwal Sholat Terdekat
          </h2>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              {jadwalTerdekat.nama_sholat === 'Dhuha' && <SunDim className="w-5 h-5 text-blue-600" />}
              {jadwalTerdekat.nama_sholat === 'Dhuhr' && <SunMedium className="w-5 h-5 text-green-600" />}
              {jadwalTerdekat.nama_sholat === 'Jumat' && <Sun className="w-5 h-5 text-purple-600" />}
              <h3 className="font-bold text-lg">{jadwalTerdekat.nama_sholat}</h3>
            </div>
            <p className="text-sm text-gray-600">Waktu: {jadwalTerdekat.waktu_mulai} - {jadwalTerdekat.waktu_selesai}</p>
          </div>
        </div>
      )}
      <div className={`bg-gradient-to-r ${jurusanHariIni.color} rounded-2xl p-6 text-white shadow-xl`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90 mb-1">Giliran Hari Ini</p>
            <h2 className="text-3xl font-bold">{jurusanHariIni.nama}</h2>
            <p className="text-lg mt-1">({jurusanHariIni.kode})</p>
          </div>
          <Award className="w-16 h-16 opacity-80" />
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          Absensi Terbaru - {jurusanHariIni.kode}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="text-left p-4 text-sm font-semibold text-gray-600">NIS</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600">Nama Siswa</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600">Kelas</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {absensiData.slice(0, 10).map(absen => {
                const siswa = siswaData.find(s => s.id_siswa === absen.id_siswa);
                return (
                  <tr key={absen.id_absen} className="border-b hover:bg-gray-50 transition">
                    <td className="p-4 text-sm text-gray-600">{siswa?.nis}</td>
                    <td className="p-4 text-sm font-medium text-gray-800">{siswa?.nama_siswa}</td>
                    <td className="p-4 text-sm text-gray-600">{siswa?.kelas}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        absen.status === 'Hadir' ? 'bg-green-100 text-green-700' :
                        absen.status === 'Izin' ? 'bg-yellow-100 text-yellow-700' :
                        absen.status === 'Sakit' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {absen.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {new Date(absen.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderJadwal = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Jadwal Sholat</h1>
        <button onClick={() => handleOpenModal('jadwal')} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition">
          <Plus className="w-5 h-5" />
          Tambah Jadwal
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jadwalSholat.map(jadwal => (
          <div key={jadwal.id} className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{jadwal.nama_sholat}</h3>
              <div className="flex gap-2">
                <button onClick={() => handleOpenModal('jadwal', jadwal)} className="text-blue-600 p-2 hover:bg-blue-50 rounded-lg">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete('jadwal', jadwal.id)} className="text-red-600 p-2 hover:bg-red-50 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Waktu: {jadwal.waktu_mulai} - {jadwal.waktu_selesai}</p>
              <p className="text-sm text-gray-600">Jurusan: {jadwal.jurusan === 'all' ? 'Semua' : jadwal.jurusan}</p>
              <p className="text-sm text-gray-600">Kelas: {jadwal.kelas}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSiswa = () => {
    const filteredSiswa = siswaData.filter(s => {
      const matchSearch = s.nama_siswa.toLowerCase().includes(searchTerm.toLowerCase()) || s.nis.includes(searchTerm);
      const matchJurusan = filterJurusan === 'all' || s.jurusan === filterJurusan;
      const matchKelas = filterKelas === 'all' || s.kelas.includes(filterKelas);
      return matchSearch && matchJurusan && matchKelas;
    });
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Data Siswa</h1>
          <button onClick={() => handleOpenModal('siswa')} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition">
            <Plus className="w-5 h-5" />
            Tambah Siswa
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type="text" placeholder="Cari siswa..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <select value={filterJurusan} onChange={(e) => setFilterJurusan(e.target.value)} className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500">
              <option value="all">Semua Jurusan</option>
              {jurusanList.map(j => <option key={j.kode} value={j.kode}>{j.kode}</option>)}
            </select>
            <select value={filterKelas} onChange={(e) => setFilterKelas(e.target.value)} className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500">
              <option value="all">Semua Kelas</option>
              <option value="10">Kelas 10</option>
              <option value="11">Kelas 11</option>
              <option value="12">Kelas 12</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b-2">
                  <th className="text-left p-4 text-sm font-semibold">NIS</th>
                  <th className="text-left p-4 text-sm font-semibold">Nama</th>
                  <th className="text-left p-4 text-sm font-semibold">Kelas</th>
                  <th className="text-left p-4 text-sm font-semibold">Jurusan</th>
                  <th className="text-left p-4 text-sm font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredSiswa.slice(0, 50).map(siswa => (
                  <tr key={siswa.id_siswa} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-sm">{siswa.nis}</td>
                    <td className="p-4 text-sm font-medium">{siswa.nama_siswa}</td>
                    <td className="p-4 text-sm">{siswa.kelas}</td>
                    <td className="p-4"><span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">{siswa.jurusan}</span></td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleOpenModal('siswa', siswa)} className="text-blue-600 p-2 hover:bg-blue-50 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete('siswa', siswa.id_siswa)} className="text-red-600 p-2 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderAbsensi = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Input Absensi - {jurusanHariIni.nama}</h1>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b-2">
                <th className="text-left p-4 text-sm font-semibold">No</th>
                <th className="text-left p-4 text-sm font-semibold">NIS</th>
                <th className="text-left p-4 text-sm font-semibold">Nama</th>
                <th className="text-left p-4 text-sm font-semibold">Kelas</th>
                <th className="text-center p-4 text-sm font-semibold">Status</th>
                <th className="text-left p-4 text-sm font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {siswaJurusanHariIni.slice(0, 50).map((siswa, idx) => {
                const absen = absensiData.find(a => a.id_siswa === siswa.id_siswa);
                return (
                  <tr key={siswa.id_siswa} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-sm">{idx + 1}</td>
                    <td className="p-4 text-sm">{siswa.nis}</td>
                    <td className="p-4 text-sm font-medium">{siswa.nama_siswa}</td>
                    <td className="p-4 text-sm">{siswa.kelas}</td>
                    <td className="p-4 text-center">
                      {absen ? (
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${absen.status === 'Hadir' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{absen.status}</span>
                      ) : (
                        <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs">Belum Absen</span>
                      )}
                    </td>
                    <td className="p-4">
                      <button onClick={() => handleOpenModal('absensi', { id_siswa: siswa.id_siswa, id_sholat: 1, status: absen?.status || 'Hadir' })} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                        {absen ? 'Edit' : 'Absen'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderLaporan = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Laporan Kehadiran</h1>
        <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition">
          <Download className="w-5 h-5" />
          Export Excel
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jurusanList.map(jurusan => {
          const siswaJurusan = siswaData.filter(s => s.jurusan === jurusan.kode && (s.kelas.startsWith('10') || s.kelas.startsWith('11')));
          const absensiJurusan = absensiData.filter(a => {
            const siswa = siswaData.find(s => s.id_siswa === a.id_siswa);
            return siswa?.jurusan === jurusan.kode && (siswa?.kelas.startsWith('10') || siswa?.kelas.startsWith('11'));
          });
          const hadirJurusan = absensiJurusan.filter(a => a.status === 'Hadir').length;
          const persenJurusan = siswaJurusan.length > 0 ? ((hadirJurusan / siswaJurusan.length) * 100).toFixed(1) : 0;
          return (
            <div key={jurusan.kode} className="bg-white rounded-xl shadow-lg p-6">
              <div className={`bg-gradient-to-r ${jurusan.color} rounded-lg p-4 mb-4 text-white`}>
                <h3 className="text-xl font-bold">{jurusan.nama}</h3>
                <p className="text-sm opacity-90">{jurusan.kode}</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Siswa:</span>
                  <span className="font-bold">{siswaJurusan.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Hadir:</span>
                  <span className="font-bold text-green-600">{hadirJurusan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Persentase:</span>
                  <span className="font-bold text-blue-600">{persenJurusan}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className={`bg-gradient-to-r ${jurusan.color} h-3 rounded-full`} style={{ width: `${persenJurusan}%` }}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderModal = () => {
    if (!showModal) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
            <h2 className="text-2xl font-bold">
              {modalType === 'jadwal' ? 'Jadwal Sholat' : modalType === 'siswa' ? 'Data Siswa' : 'Input Absensi'}
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {modalType === 'jadwal' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Nama Sholat</label>
                  <input type="text" value={formData.nama_sholat || ''} onChange={(e) => setFormData({ ...formData, nama_sholat: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Waktu Mulai</label>
                  <input type="time" value={formData.waktu_mulai || ''} onChange={(e) => setFormData({ ...formData, waktu_mulai: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Waktu Selesai</label>
                  <input type="time" value={formData.waktu_selesai || ''} onChange={(e) => setFormData({ ...formData, waktu_selesai: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </>
            )}
            {modalType === 'siswa' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">NIS</label>
                  <input type="text" value={formData.nis || ''} onChange={(e) => setFormData({ ...formData, nis: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nama Siswa</label>
                  <input type="text" value={formData.nama_siswa || ''} onChange={(e) => setFormData({ ...formData, nama_siswa: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </>
            )}
            {modalType === 'absensi' && (
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select value={formData.status || 'Hadir'} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2 border rounded-lg">
                  <option value="Hadir">Hadir</option>
                  <option value="Izin">Izin</option>
                  <option value="Sakit">Sakit</option>
                  <option value="Alpa">Alpa</option>
                </select>
              </div>
            )}
          </div>
          <div className="flex gap-3 p-6 border-t">
            <button onClick={handleCloseModal} className="flex-1 px-4 py-3 border rounded-lg hover:bg-gray-50">Batal</button>
            <button onClick={handleSave} className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Simpan</button>
          </div>
        </div>
      </div>
    );
  };

  if (currentView === 'landing') return renderLandingPage();
  if (currentView === 'login') return renderLoginPage();
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-800">Absensi Sholat</h1>
                  <p className="text-xs text-gray-500">SMKN 2 Singosari</p>
                </div>
              </div>
              <div className="hidden md:flex gap-1">
                {[
                  { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
                  { id: 'jadwal', icon: Calendar, label: 'Jadwal' },
                  { id: 'siswa', icon: Users, label: 'Siswa' },
                  { id: 'absensi', icon: BookOpen, label: 'Absensi' },
                  { id: 'laporan', icon: TrendingUp, label: 'Laporan' }
                ].map(item => (
                  <button key={item.id} onClick={() => setCurrentPage(item.id as any)} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${currentPage === item.id ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>
                    <item.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="relative">
                <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">A</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-semibold text-gray-800">{userInfo.name}</p>
                    <p className="text-xs text-gray-500">{userInfo.role}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border py-2">
                    <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Pengaturan</span>
                    </button>
                    <button onClick={handleLogout} className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-red-600">
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="pt-24 px-6 pb-12 max-w-7xl mx-auto">
        {currentPage === 'dashboard' && renderDashboard()}
        {currentPage === 'jadwal' && renderJadwal()}
        {currentPage === 'siswa' && renderSiswa()}
        {currentPage === 'absensi' && renderAbsensi()}
        {currentPage === 'laporan' && renderLaporan()}
      </div>
      {renderModal()}
    </div>
  );
}