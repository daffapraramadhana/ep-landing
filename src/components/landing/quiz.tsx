import { useState } from 'react';
import Image from 'next/image';

const questions = {
  coffee: {
    prompt: 'Would you ___ some coffee?',
    options: ['likes', 'like', 'liked', 'liking'],
    correct: 'like',
    hint: 'Setelah “would”, pakai bentuk dasar “like”.',
    height: 720,
  },
  quiz: {
    prompt: 'Ten thirty ___ for me.',
    options: ['work', 'works', 'working', 'worked'],
    correct: 'works',
    hint: '“Ten thirty” merujuk pada satu waktu. Jadi, gunakan “works”.',
    height: 2280,
  },
};

// The hit areas align with the app captures at their native 390px layout width.
export function Quiz({
  name,
  onResult,
}: {
  name: keyof typeof questions;
  onResult: (value: string) => void;
}) {
  const [choice, choose] = useState('');
  const [graded, grade] = useState(false);
  const { options, correct, hint, prompt, height } = questions[name];
  function check() {
    if (graded) {
      choose('');
      grade(false);
      onResult('');
      return;
    }
    grade(true);
    onResult((choice === correct ? 'Tepat! ' : 'Coba perhatikan lagi. ') + hint);
  }
  const question = (
    <>
      <Image unoptimized width={1170} height={height} src={'/landing/' + name + '.webp'} alt={prompt} />
      <div className="choices" role="group" aria-label={prompt}>
        {options.map((option) => {
          const state = graded
            ? option === correct
              ? 'right'
              : option === choice
                ? 'wrong'
                : ''
            : option === choice
              ? 'chosen'
              : '';
          return (
            <button
              key={option}
              className={state}
              disabled={graded}
              onClick={() => choose(option)}
              aria-pressed={option === choice}
            >
              {option}
            </button>
          );
        })}
      </div>
    </>
  );
  return (
    <>
      {name === 'coffee' ? <div className="pic">{question}</div> : question}
      <button className="check" disabled={!choice} onClick={check}>
        {graded ? 'COBA LAGI' : 'PERIKSA'}
      </button>
    </>
  );
}
