'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 12;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const goToSlide = (n: number) => {
    const newSlide = Math.max(0, Math.min(n, totalSlides - 1));
    setCurrentSlide(newSlide);
  };

  const progressWidth = (currentSlide / (totalSlides - 1)) * 100;

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700&display=swap');

        :root {
          --bg: #0d0e10;
          --fg: #f8f4ee;
          --muted: #d0c7b9;
          --accent: #0b73a3;
          --accent2: #fac36b;
          --panel: rgba(255, 255, 255, 0.08);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Red Hat Display', sans-serif;
          background: var(--bg);
          color: var(--fg);
          overflow: hidden;
        }

        .slide-bg {
          background: radial-gradient(1500px 800px at 10% -10%, rgba(11, 115, 163, 0.23), transparent 60%),
            radial-gradient(1200px 700px at 120% 120%, rgba(250, 195, 107, 0.17), transparent 60%),
            url('https://www.transparenttextures.com/patterns/asfalt-dark.png'),
            linear-gradient(180deg, #131415, #0c0c0e);
          background-blend-mode: screen, screen, overlay, normal;
        }

        h1,
        h2,
        h3 {
          line-height: 1.1;
          font-weight: 700;
        }

        h1 {
          font-size: clamp(2.7rem, 6.5vw, 5.4rem);
        }

        h2 {
          font-size: clamp(2.1rem, 4.4vw, 3.4rem);
        }

        h3 {
          font-size: clamp(1.45rem, 2.3vw, 2.2rem);
          color: var(--accent);
          font-weight: 600;
        }

        p {
          margin-top: 0.65em;
          font-size: 1.22rem;
          line-height: 1.65;
        }

        ul,
        ol {
          margin-top: 1em;
          font-size: 1.18rem;
          line-height: 1.6;
          padding-left: 1.4em;
        }

        li {
          margin: 0.35em 0;
        }

        .kicker {
          text-transform: uppercase;
          letter-spacing: 0.18em;
          font-size: 0.95rem;
          color: var(--muted);
          margin-bottom: 0.9rem;
          font-weight: 600;
        }

        .chips {
          display: flex;
          gap: 10px;
          margin-top: 1.2rem;
          flex-wrap: wrap;
        }

        .chip {
          padding: 0.45em 0.9em;
          border-radius: 999px;
          font-size: 0.95rem;
          background: var(--panel);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        table {
          width: 100%;
          margin-top: 1.8rem;
          border-collapse: collapse;
        }

        th {
          background: var(--accent);
          color: #fff;
          padding: 14px 16px;
          font-weight: 600;
          text-align: left;
          font-size: 1.05rem;
        }

        td {
          padding: 14px 16px;
          background: var(--panel);
          border: 1px solid rgba(255, 255, 255, 0.18);
          font-size: 1.12rem;
          vertical-align: top;
          border-radius: 6px;
        }
      `}</style>

      <div className="relative h-screen">
        {/* Slide 1: HERO */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="kicker">Silaturahmi & Arah Kolaborasi</div>
            <h1>
              Nempo × <span style={{ color: 'var(--accent2)' }}>DPRD Garut</span>
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '1.32rem' }}>
              Gerakan Ekosistem Kreatif: Wisata • UMKM • Seni-Budaya • Karir Anak Muda
            </p>
            <div className="chips">
              <span className="chip">Ekosistem Berbasis Komunitas</span>
              <span className="chip">Tanpa Minta Anggaran</span>
              <span className="chip">Siap Dijalankan Bertahap</span>
            </div>
          </div>
        </section>

        {/* Slide 2: APA ITU NEMPO */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>Apa Itu Nempo?</h2>
            <p>
              <b>Nempo</b> adalah ekosistem kreatif yang menghubungkan potensi wisata, UMKM, seni-budaya, komunitas,
              dan anak muda menjadi ruang kolaborasi yang saling menguatkan.
            </p>

            <h3 style={{ marginTop: '1.4rem' }}>Visi</h3>
            <p>
              <b>Garut yang kreatif, berdaya, maju secara ekonomi, dan bangga pada identitas budayanya.</b>
            </p>

            <h3 style={{ marginTop: '1.4rem' }}>Misi</h3>
            <ul>
              <li>Menghubungkan potensi lokal agar saling menguatkan</li>
              <li>Menyediakan ruang tampil & ruang belajar bagi komunitas & talenta</li>
              <li>Mendorong UMKM naik kelas melalui branding & digitalisasi</li>
              <li>Membuka peluang karir tanpa harus merantau</li>
            </ul>
          </div>
        </section>

        {/* Slide 3: LATAR BELAKANG */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>Latar Belakang</h2>
            <p>Garut kaya potensi, namun belum terintegrasi dalam satu ekosistem yang saling menguatkan.</p>
            <ul>
              <li>Wisata, UMKM, dan seni berjalan sendiri-sendiri</li>
              <li>Dampak ekonomi belum optimal</li>
              <li>Narasi kota belum kuat</li>
              <li>Banyak anak muda merasa masa depan ada di luar daerah</li>
            </ul>
            <p>
              <b>Nempo hadir → Menghubungkan Potensi → Menjadi Ekosistem → Menjadi Peluang Nyata.</b>
            </p>
          </div>
        </section>

        {/* Slide 4: EKOSISTEM NEMPO */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>Ekosistem Nempo</h2>
            <h3>Nempo Garut</h3>
            <p>Portal informasi wisata, UMKM & event daerah.</p>
            <h3 style={{ marginTop: '1rem' }}>Nempo Creative</h3>
            <p>Branding & produksi konten berbasis identitas lokal.</p>
            <h3 style={{ marginTop: '1rem' }}>Kadangu</h3>
            <p>Ruang seni, ekspresi, serta regenerasi talenta lokal.</p>
          </div>
        </section>

        {/* Slide 5: ARAH BESAR */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>Arah Besar</h2>
            <ul>
              <li>Peta potensi kota terintegrasi</li>
              <li>Talent hub: talenta ↔ peluang kerja</li>
              <li>Marketplace kolaborasi UMKM & komunitas</li>
            </ul>
            <p>
              <i>Tujuan: Anak muda dapat berkembang & bekerja dari Garut — tanpa harus merantau.</i>
            </p>
          </div>
        </section>

        {/* Slide 6: PROGRAM STRATEGIS */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>Program Strategis 2025–2026</h2>
            <table>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Dampak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Portal Wisata & UMKM</td>
                  <td>Informasi jelas, belanja lokal naik</td>
                </tr>
                <tr>
                  <td>Teman Lokal Garut</td>
                  <td>Wisata humanis & berinteraksi</td>
                </tr>
                <tr>
                  <td>Kadangu Showcase</td>
                  <td>Ruang seni aktif kembali</td>
                </tr>
                <tr>
                  <td>Skill Class</td>
                  <td>Anak muda siap kerja digital</td>
                </tr>
                <tr>
                  <td>Festival Kolaborasi</td>
                  <td>Identitas kota menguat</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Slide 7: HARAPAN KOLABORASI */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>Harapan Kolaborasi</h2>
            <p>
              <b>Tidak meminta anggaran.</b>
            </p>
            <ol>
              <li>Legitimasi gerakan</li>
              <li>Akses koordinasi lintas dinas</li>
              <li>Dilibatkan dalam agenda daerah</li>
            </ol>
          </div>
        </section>

        {/* Slide 8: PROGRAM KOLABORASI */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>PROGRAM KOLABORASI NEMPO × DPRD GARUT</h2>
            <p className="muted">Siap dijalankan bertahap</p>
          </div>
        </section>

        {/* Slide 9: PROGRAM PRIORITAS */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 8 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>A. Program Prioritas</h2>
            <table>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Peran DPRD</th>
                  <th>Dampak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Peta Wisata & UMKM</td>
                  <td>Koordinasi lintas dinas</td>
                  <td>Wisata & UMKM bergerak</td>
                </tr>
                <tr>
                  <td>Kadangu Showcase</td>
                  <td>Ruang & izin publik</td>
                  <td>Komunitas kreatif tumbuh</td>
                </tr>
                <tr>
                  <td>Teman Lokal Garut</td>
                  <td>Sinergi desa wisata</td>
                  <td>Wisata berkarakter ramah</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Slide 10: PEMERATAAN WILAYAH */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 9 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>B. Pemerataan Wilayah</h2>
            <table>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Dampak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nempo Masuk Desa</td>
                  <td>Potensi desa terlihat & dihidupkan</td>
                </tr>
                <tr>
                  <td>Satu Showcase Satu Kecamatan</td>
                  <td>Ekonomi lokal bergerak</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Slide 11: PENGEMBANGAN KARIR */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 10 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <h2>C. Pengembangan Karir & Startup Lokal</h2>
            <table>
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Output</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Inkubasi Karir</td>
                  <td>Portofolio → Kerja</td>
                </tr>
                <tr>
                  <td>Creative Internship Hub</td>
                  <td>Talenta ↔ UMKM</td>
                </tr>
                <tr>
                  <td>Nempo Tech Lab</td>
                  <td>Startup Digital Lokal Garut</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Slide 12: PENUTUP */}
        <section
          className={`slide-bg absolute inset-0 flex items-center justify-center px-[8vw] py-[6vw] transition-all duration-600 ${
            currentSlide === 11 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            <p style={{ fontSize: '1.4rem', lineHeight: '1.75' }}>
              "Kami tidak datang hanya membawa ide — tetapi sistem kerja yang sudah berjalan. Yang kami butuhkan bukan
              anggaran, tetapi ruang bergerak dan dukungan koordinasi. Tujuan akhirnya sederhana:{' '}
              <b>Garut berkembang karena masyarakat & anak mudanya bergerak bersama.</b>"
            </p>
          </div>
        </section>

        {/* Slide Number */}
        <div className="fixed top-4 right-5 px-3 py-2 text-base bg-black/35 backdrop-blur-md rounded-lg z-20">
          {currentSlide + 1}
        </div>

        {/* Progress Bar */}
        <div className="fixed left-0 right-0 bottom-[18px] flex justify-center z-20">
          <div className="w-[min(72vw,1100px)] h-1.5 bg-[#3c3c3c] rounded overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] transition-all duration-300"
              style={{ width: `${progressWidth}%` }}
            />
          </div>
        </div>

        {/* Navigation Zones */}
        <div className="fixed inset-0 grid grid-cols-2 z-25">
          <div className="cursor-pointer" onClick={() => goToSlide(currentSlide - 1)} />
          <div className="cursor-pointer" onClick={() => goToSlide(currentSlide + 1)} />
        </div>
      </div>
    </>
  );
}
