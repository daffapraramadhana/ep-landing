'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { APP_NAME, MASCOT_NAME } from '@/lib/brand';
import { Quiz } from './quiz';
import { Showcase } from './showcase';
import './landing.css';

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/$/, "");

const questions = [
  [
    'Bagaimana cara mulai belajar?',
    'Daftar dengan nama, email, dan kata sandi. Setelah admin menyetujui akunmu, masuk dan pilih materi di beranda.',
  ],
  [
    'Apa bedanya Talk to ' + MASCOT_NAME + ' dan Latihan berbicara?',
    'Di Talk to ' +
      MASCOT_NAME +
      ' kamu bisa ngobrol bebas dengan AI. Di Latihan berbicara kamu melatih pelafalan satu kalimat dari materi yang dipilih.',
  ],
  [
    'Kenapa Talk to ' + MASCOT_NAME + ' belum muncul?',
    'Menu ini muncul jika fitur percakapan AI diaktifkan untuk akunmu. Hubungi admin jika kamu memerlukan akses.',
  ],
  [
    'Apakah suara saya direkam?',
    'Untuk Talk to ' +
      MASCOT_NAME +
      ', aplikasi meminta persetujuan agar ElevenLabs bisa memproses suara dan rekaman bisa disimpan untuk penilaian. Simulasi di halaman ini tidak menggunakan mikrofon.',
  ],
  [
    'Bagaimana cara mendapat XP dari percakapan?',
    'Kamu bisa mendapat XP jika sesi cukup lama dan kamu cukup banyak berbicara. Ada batas durasi harian dan mingguan untuk Talk to ' +
      MASCOT_NAME +
      '.',
  ],
];
const situations = [
  [
    'Kafe',
    'Would you like some coffee?',
    'Tawarkan kopi kepada pelanggan dengan sopan.',
    'barista',
    'Barista',
  ],
  [
    'Rapat',
    'Could we move the meeting to ten?',
    'Minta jadwal rapat digeser ke jam sepuluh.',
    'office',
    'Karyawan',
  ],
  [
    'Hotel',
    'May I see your booking confirmation?',
    'Minta tamu menunjukkan bukti pemesanan kamar.',
    'hotel',
    'Resepsionis',
  ],
];

function Wordmark() {
  return (
    <div className="wordmark">
      <Image src="/icon.svg" width={50} height={50} unoptimized alt="" />
      {APP_NAME.slice(0, -2)}
      <span className="accent">{APP_NAME.slice(-2)}</span>
    </div>
  );
}

function Situations() {
  const [index, select] = useState(0);
  const [, line, description, image, role] = situations[index];
  return (
    <section className="world" id="situasi">
      <div className="wrap split">
        <div>
          <div className="kicker">DI TEMPAT KERJA</div>
          <h2>Satu kalimat untuk mulai ngobrol.</h2>
          <div className="tabs" role="group" aria-label="Situasi kerja">
            {situations.map(([label], i) => (
              <button
                className="situation"
                key={label}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="example" aria-live="polite">
            <strong lang="en">“{line}”</strong>
            <p>{description}</p>
          </div>
        </div>
        <Image
          key={image}
          className="scene"
          unoptimized
          width={1536}
          height={1024}
          src={'/landing/' + image + '.webp'}
          alt={role + ' dan ' + MASCOT_NAME}
        />
      </div>
    </section>
  );
}

function CoffeeLesson() {
  const [result, setResult] = useState('');
  return (
    <section className="coffee" id="latihan">
      <div className="wrap split">
        <div className="boxwrap">
          <div className="box">
            <Quiz name="coffee" onResult={setResult} />
          </div>
        </div>
        <div>
          <div className="kicker">LATIHAN SINGKAT</div>
          <h2>
            Sekarang, <span className="accent">giliranmu.</span>
          </h2>
          <p>
            Seorang pelanggan baru datang. Pilih kata yang pas untuk menawarkan kopi, lalu tekan Periksa.
          </p>
          <output aria-live="polite">{result}</output>
        </div>
      </div>
    </section>
  );
}

export function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (
      !root.current ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.IntersectionObserver
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          target.classList.add('pop');
          target.animate(
            [
              { opacity: 0.65, transform: 'translateY(15px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 520, easing: 'ease-out' },
          );
        }),
      { threshold: 0.12 },
    );
    root.current
      .querySelectorAll('.showgrid,.world .split,.coffee .split,.habitview,.end .wrap')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className="mitha-world">
      <div className="intro">
        <div className="wrap">
          <header>
            <Wordmark />
            <nav aria-label="Navigasi utama">
              <a href="#fitur">Fitur</a>
              <a href="#situasi">Situasi kerja</a>
              <a href="#faq">FAQ</a>
            </nav>
            <Link className="act" data-kind="login" href={appUrl + "/login"}>
              Masuk
            </Link>
          </header>
          <div className="world-hero">
            <h1>
              Takut salah ngomong?
              <br />
              <span className="accent">Latihan bareng {MASCOT_NAME}.</span>
            </h1>
            <p>
              Ngobrol bahasa Inggris bareng tutor AI sebelum rapat, menyapa tamu, atau melayani
              pelanggan.
            </p>
            <a className="act" href="#latihan">
              Coba latihan <ArrowRight size={22} strokeWidth={2.6} />
            </a>
          </div>
        </div>
        <div className="stage">
          <div className="portal">
            <Image
              unoptimized
              priority
              width={1983}
              height={793}
              src="/landing/portal.webp"
              alt={MASCOT_NAME + ' muncul dari layar ponsel'}
            />
          </div>
        </div>
      </div>
      <main>
        <Showcase progressRef={progress} />
        <Situations />
        <CoffeeLesson />
        <section className="habit">
          <div className="wrap split">
            <div>
              <div className="kicker">PROGRES BELAJAR</div>
              <h2>Hari ini satu kalimat. Besok lanjut lagi.</h2>
              <p>
                Kumpulkan XP setiap kali menyelesaikan materi. Lihat hari aktifmu minggu ini dan cek
                keterampilan yang masih perlu dilatih.
              </p>
              <a className="jump" href="#fitur" onClick={() => progress.current?.click()}>
                Lihat contoh progres →
              </a>
            </div>
            <div className="habitview">
              <Image
                unoptimized
                width={900}
                height={225}
                src="/landing/xp.webp"
                alt="240 XP, 3 materi selesai dan streak terbaik 5 hari"
              />
              <Image
                unoptimized
                width={1050}
                height={696}
                src="/landing/week.webp"
                alt="Lima hari aktif minggu ini"
              />
            </div>
          </div>
        </section>
        <section className="faq" id="faq">
          <div className="wrap">
            <div>
              <h2>Masih penasaran?</h2>
              <Image
                unoptimized
                width={768}
                height={768}
                src="/mascot/variants/daily-streak.webp"
                alt={MASCOT_NAME + ' dengan kalender'}
              />
            </div>
            <div>
              {questions.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="end">
          <div className="wrap">
            <Image unoptimized width={768} height={768} src="/mascot/variants/achieving.webp" alt="" />
            <div>
              <h2>
                Dari “Hello” ke
                <br />
                obrolan pertama.
              </h2>
              <Link className="act" data-kind="light" href={appUrl + "/register"}>
                Daftar sekarang <ArrowRight size={22} strokeWidth={2.6} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Wordmark />
        <span>
          © {new Date().getFullYear()} {APP_NAME}
        </span>
      </footer>
    </div>
  );
}
