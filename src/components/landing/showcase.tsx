import Image from 'next/image';
import { useRef, useState, type Ref } from 'react';
import { MASCOT_NAME } from '@/lib/brand';
import { Quiz } from './quiz';
import { useDemo } from './use-demo';

const features = [
  {
    id: 'talk',
    label: 'Talk to ' + MASCOT_NAME,
    tag: 'PERCAKAPAN SUARA',
    description:
      'Gimana caranya minta jadwal rapat digeser? Dengarkan obrolan ini, lalu lihat saran dari ' +
      MASCOT_NAME +
      '.',
    action: '▶　Putar percakapan',
  },
  {
    id: 'home',
    label: 'Latihan harian',
    tag: 'MATERI HARI INI',
    description:
      'Cek target belajarmu dan buka materi tentang jadwal rapat. Gulir layar ponsel untuk melihat latihan lainnya.',
    action: 'Buka kuis →',
  },
  {
    id: 'speech',
    label: 'Latihan berbicara',
    tag: 'PENGUCAPAN',
    description:
      'Ketuk mikrofon di layar untuk melihat simulasi rekaman. Demo ini tidak mengakses mikrofonmu.',
    action: '▶　Coba simulasi',
  },
  {
    id: 'quiz',
    label: 'Kuis',
    tag: 'PILIHAN GANDA',
    description:
      'Jam setengah sebelas cocok buatmu. Pilih kata yang tepat, lalu tekan Periksa di layar ponsel.',
    action: '',
  },
  {
    id: 'progress',
    label: 'Progres belajar',
    tag: 'AKTIVITAS MINGGUAN',
    description: 'Gulir layar ponsel untuk melihat XP, akurasi per keterampilan, dan hari aktifmu.',
    action: 'Lihat minggu ini ↓',
  },
] as const;
type Feature = (typeof features)[number]['id'];
const shots = {
  request: [1599, 'Minta perubahan jadwal rapat'],
  reply: [1758, MASCOT_NAME + ' menyarankan jam setengah sebelas'],
  conversation: [1932, 'Percakapan tentang jadwal rapat'],
  feedback: [1068, 'Saran untuk meminta perubahan jadwal dengan lebih sopan'],
} as const;

export function Showcase({ progressRef }: { progressRef: Ref<HTMLButtonElement> }) {
  const [id, select] = useState<Feature>('talk');
  const [feedback, setFeedback] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const demo = useDemo();
  const shot = feedback ? 'feedback' : demo.shot;
  const feature = features.find((f) => f.id === id)!;
  function change(next: Feature) {
    demo.stop();
    setFeedback(false);
    select(next);
    setScrolled(false);
    if (screen.current) screen.current.scrollTop = 0;
  }
  function run() {
    const el = screen.current;
    if (id === 'home') return change('quiz');
    if (id === 'progress' && el) {
      el.scrollTo({
        top: scrolled ? 0 : el.scrollHeight,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
      return;
    }
    setFeedback(false);
    demo.play(id === 'speech');
  }
  function toggleFeedback() {
    demo.stop();
    setFeedback(!feedback);
    if (!feedback) demo.setNote('Contoh feedback setelah sesi ngobrol.');
  }
  return (
    <section className="show" id="fitur">
      <div className="wrap">
        <h2>
          Mau mulai <span>dari mana?</span>
        </h2>
        <div className="showgrid">
          <div className="menu" role="group" aria-label="Pilih fitur">
            {features.map((item, i) => (
              <button
                key={item.id}
                className="pick"
                ref={item.id === 'progress' ? progressRef : undefined}
                aria-pressed={item.id === id}
                aria-controls="preview"
                onClick={() => change(item.id)}
              >
                <b>0{i + 1}</b>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="device">
            <div
              id="preview"
              className="screen"
              ref={screen}
              tabIndex={0}
              role="region"
              aria-label={'Pratinjau ' + feature.label}
              onScroll={(e) => {
                if (id === 'progress')
                  setScrolled(e.currentTarget.scrollTop > e.currentTarget.clientHeight);
              }}
            >
              {id === 'talk' && (
                <div className="inTalk">
                  <Image
                    key={shot}
                    unoptimized
                    src={'/landing/' + shot + '.webp'}
                    alt={shots[shot][1]}
                    width={1050}
                    height={shots[shot][0]}
                  />
                </div>
              )}
              {id === 'home' && (
                <div>
                  <Image
                    unoptimized
                    src="/landing/home.webp"
                    width={1170}
                    height={3876}
                    alt="Beranda belajar, materi Scheduling a meeting dan target harian"
                  />
                  <button className="start-demo" aria-label="Buka kuis" onClick={run} />
                </div>
              )}
              {id === 'speech' && (
                <div className="voice4">
                  <Image
                    unoptimized
                    src={demo.playing ? '/landing/recording.webp' : '/landing/speak.webp'}
                    width={1170}
                    height={2280}
                    alt="Ucapkan Ten thirty works for me."
                  />
                  {demo.playing && (
                    <>
                      <div className="bars" aria-hidden>
                        {Array.from({ length: 22 }, (_, i) => (
                          <i key={i} style={{ height: 22 + Math.abs(Math.sin(i * 1.64)) * 74 + '%' }} />
                        ))}
                      </div>
                      <b className="timer">0:{String(demo.elapsed).padStart(2, '0')} / 0:30</b>
                    </>
                  )}
                  <button
                    className="mic"
                    aria-label={demo.playing ? 'Hentikan simulasi' : 'Simulasi rekaman'}
                    onClick={run}
                  />
                </div>
              )}
              {id === 'quiz' && (
                <div className="quiz4">
                  <Quiz name="quiz" onResult={demo.setNote} />
                </div>
              )}
              {id === 'progress' && (
                <div>
                  <Image
                    unoptimized
                    src="/landing/progress.webp"
                    width={1170}
                    height={6360}
                    alt="Kemajuan belajarmu, akurasi per keterampilan dan hari aktif"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="info">
            <div className="kicker">{feature.tag}</div>
            <h3>{id === 'quiz' ? 'Kuis singkat' : feature.label}</h3>
            <p>{feature.description}</p>
            {feature.action && (
              <button className="run" onClick={run}>
                {demo.playing
                  ? '■　Hentikan'
                  : id === 'progress' && scrolled
                    ? 'Kembali ke atas ↑'
                    : feature.action}
              </button>
            )}
            {id === 'talk' && (
              <button className="link4" onClick={toggleFeedback}>
                {feedback ? 'Kembali ke percakapan' : 'Lihat feedback'}
              </button>
            )}
            <small aria-live="polite">{demo.note}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
