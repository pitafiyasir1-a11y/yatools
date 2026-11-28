"use client";

import { useState } from "react";

const TYPES = [
  { value: "multiple choice", label: "Multiple choice", hint: "multiple-choice questions with 4 options (A–D)" },
  { value: "true or false", label: "True or false", hint: "true-or-false questions" },
  { value: "mixed", label: "Mixed", hint: "a mix of multiple-choice (4 options) and true-or-false questions" },
];

const DIFFICULTIES = [
  { value: "easy", label: "Easy", hint: "easy, for beginners" },
  { value: "medium", label: "Medium", hint: "medium difficulty" },
  { value: "hard", label: "Hard", hint: "hard, for experts" },
];

const COUNTS = [
  { value: "5", label: "5 questions" },
  { value: "10", label: "10 questions" },
];

const MAX_LEN = 500;

type Status = "idle" | "loading" | "ready" | "error";

type Question = {
  text: string;
  options: string[];
  answer: string; // letter ("A".."D") or "True"/"False"
};

function parseQuiz(text: string): Question[] {
  // Expected format (enforced by the prompt):
  // Q1. Question text?
  // A) option one
  // B) option two
  // C) option three
  // D) option four
  // Answer: B
  const blocks = text.split(/(?=^Q\d+[.)]\s)/m).filter((b) => /^Q\d+[.)]\s/.test(b));
  const out: Question[] = [];
  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) continue;
    const qText = lines[0].replace(/^Q\d+[.)]\s*/, "").trim();
    const options: string[] = [];
    let answer = "";
    for (const line of lines.slice(1)) {
      const opt = line.match(/^([A-D])[.)]\s*(.+)$/);
      if (opt) {
        options.push(opt[2].trim());
        continue;
      }
      const ans = line.match(/^Answer:\s*(.+)$/i);
      if (ans) answer = ans[1].trim();
    }
    if (!qText || !answer) continue;
    // True/false: answer is the word; multiple choice: letter.
    const norm = answer.replace(/^[A-D][.)]?\s*/i, (m) => m[0].toUpperCase());
    out.push({ text: qText, options, answer: norm });
  }
  return out;
}

function isCorrect(q: Question, choice: string): boolean {
  const a = q.answer.trim().toLowerCase();
  if (q.options.length === 0) return a === choice.toLowerCase();
  // choice is the letter the user picked.
  if (/^[a-d]$/.test(a)) return a === choice.toLowerCase();
  // Answer given as the option text itself.
  const idx = q.options.findIndex((o) => o.trim().toLowerCase() === a);
  if (idx >= 0) return "abcd"[idx] === choice.toLowerCase();
  // True/false with options True/False.
  const tf = q.options.findIndex((o) => o.trim().toLowerCase() === a);
  if (tf >= 0) return "abcd"[tf] === choice.toLowerCase();
  return false;
}

export default function AiQuizGeneratorClient() {
  const [topic, setTopic] = useState("");
  const [qtype, setQtype] = useState("multiple choice");
  const [difficulty, setDifficulty] = useState("medium");
  const [count, setCount] = useState("5");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [raw, setRaw] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [showScore, setShowScore] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    const t = topic.trim();
    if (!t) {
      setStatus("error");
      setError("Enter a topic for the quiz first.");
      return;
    }
    const type = TYPES.find((x) => x.value === qtype)!;
    const diff = DIFFICULTIES.find((x) => x.value === difficulty)!;
    setStatus("loading");
    setError(null);
    setPicked({});
    setShowScore(false);
    try {
      const res = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Create a quiz with exactly ${count} ${type.hint} about the following topic, ${diff.hint}. Use ONLY this format, no preamble, no explanation, no extra text:\n\nQ1. Question text?\nA) first option\nB) second option\nC) third option\nD) fourth option\nAnswer: B\n\nFor true-or-false questions use only "A) True" and "B) False" and Answer: A or Answer: B. Make every question factually correct.\n\nTopic: ${t}`,
            },
          ],
        }),
      });
      if (!res.ok) throw new Error(`AI service returned ${res.status}. Please try again in a moment.`);
      const out = (await res.text()).trim();
      if (!out) throw new Error("The AI returned an empty result. Please try again.");
      // The free text model returns a plain-text "limit reached" message
      // with HTTP 200 when the daily per-IP quota is spent — never show
      // that as a quiz. Say so plainly instead.
      if (/free limit reached|service_unavailable|at its limit/i.test(out)) {
        throw new Error("The free AI service hit its daily limit — it resets at midnight UTC. Please try again tomorrow.");
      }
      setRaw(out);
      setQuestions(parseQuiz(out));
      setStatus("ready");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copy failed — select the text manually instead.");
    }
  };

  const download = () => {
    const blob = new Blob([raw], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yatools-ai-quiz.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const busy = status === "loading";
  const answered = Object.keys(picked).length;
  const score =
    questions.length > 0
      ? questions.reduce((s, q, i) => (picked[i] !== undefined && isCorrect(q, picked[i]) ? s + 1 : s), 0)
      : 0;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 md:p-8">
        <div className="flex items-end justify-between mb-2">
          <label className="field-label !mb-0" htmlFor="quiz-topic">
            What should the quiz be about?
          </label>
          <span className="font-mono2 text-xs" style={{ color: "var(--muted)" }}>
            {topic.length}/{MAX_LEN}
          </span>
        </div>
        <textarea
          id="quiz-topic"
          className="textarea"
          value={topic}
          onChange={(e) => setTopic(e.target.value.slice(0, MAX_LEN))}
          placeholder="e.g. the solar system, World War II, basic Python, or photosynthesis…"
          rows={3}
        />

        <div className="grid sm:grid-cols-3 gap-4 mt-5">
          <div>
            <label className="field-label" htmlFor="quiz-type">
              Question type
            </label>
            <select
              id="quiz-type"
              className="select"
              value={qtype}
              onChange={(e) => setQtype(e.target.value)}
            >
              {TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="quiz-difficulty">
              Difficulty
            </label>
            <select
              id="quiz-difficulty"
              className="select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              {DIFFICULTIES.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="quiz-count">
              How many?
            </label>
            <select
              id="quiz-count"
              className="select"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            >
              {COUNTS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="btn btn-primary w-full mt-5" onClick={generate} disabled={busy}>
          {busy ? "Making your quiz…" : "Generate quiz"}
        </button>

        {status === "loading" && (
          <div className="result-box mt-6 text-center">
            <p className="font-bold">Making your quiz…</p>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
              Please keep this tab open.
            </p>
          </div>
        )}

        {status === "error" && error && (
          <div className="notice notice-warn mt-6">
            <strong>Something went wrong.</strong> {error}
          </div>
        )}
      </div>

      {status === "ready" && questions.length > 0 && (
        <div className="mt-6">
          <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
            <p className="sec-label !mb-0">Your quiz — tap an answer</p>
            <span className="font-mono2 text-xs" style={{ color: "var(--muted)" }}>
              {answered}/{questions.length} answered
              {showScore ? ` · score ${score}/${questions.length}` : ""}
            </span>
          </div>
          {questions.map((q, qi) => {
            const chosen = picked[qi];
            return (
              <div key={qi} className="card p-6 mt-4">
                <p className="font-bold" style={{ lineHeight: 1.6 }}>
                  {qi + 1}. {q.text}
                </p>
                <div className="grid gap-2 mt-4">
                  {q.options.map((opt, oi) => {
                    const letter = "ABCD"[oi];
                    const isPicked = chosen === letter;
                    const correct = isCorrect(q, letter);
                    let style: React.CSSProperties = { textAlign: "left", justifyContent: "flex-start" };
                    if (chosen !== undefined) {
                      if (isPicked && correct) style = { ...style, borderColor: "#28c840", background: "rgba(40,200,64,0.12)" };
                      else if (isPicked && !correct) style = { ...style, borderColor: "var(--red)", background: "rgba(255,60,60,0.10)" };
                      else if (correct) style = { ...style, borderColor: "#28c840" };
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        className="btn"
                        style={style}
                        onClick={() => setPicked((p) => ({ ...p, [qi]: letter }))}
                        disabled={chosen !== undefined}
                      >
                        <span className="font-mono2 mr-2">{letter})</span> {opt}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p className="text-sm mt-3" style={{ color: "var(--muted)" }}>
                    {isCorrect(q, chosen)
                      ? "Correct!"
                      : `Not quite — the answer is ${q.answer}.`}
                  </p>
                )}
              </div>
            );
          })}
          <div className="flex flex-wrap gap-3 mt-5">
            <button
              className="btn btn-primary"
              onClick={() => setShowScore(true)}
              disabled={answered < questions.length}
            >
              {showScore ? `Your score: ${score} / ${questions.length}` : "See my score"}
            </button>
            <button className="btn" onClick={generate} disabled={busy}>
              New quiz, same topic
            </button>
            <button className="btn" onClick={copy}>
              {copied ? "Copied!" : "Copy quiz"}
            </button>
            <button className="btn" onClick={download}>
              Download .txt
            </button>
          </div>
          <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
            AI quizzes can contain a wrong answer — check the answers before using a quiz for a class or a test.
          </p>
        </div>
      )}

      {status === "ready" && questions.length === 0 && raw && (
        <div className="card p-6 md:p-8 mt-6">
          <p className="sec-label">Your quiz</p>
          <p className="mt-3" style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>
            {raw}
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <button className="btn btn-primary" onClick={copy}>
              {copied ? "Copied!" : "Copy quiz"}
            </button>
            <button className="btn" onClick={download}>
              Download .txt
            </button>
          </div>
          <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
            AI quizzes can contain a wrong answer — check the answers before using a quiz for a class or a test.
          </p>
        </div>
      )}
    </div>
  );
}
