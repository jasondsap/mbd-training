"use client";

import { useId, useState } from "react";

export type KnowledgeQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
};

function KnowledgeCheckItem({ item, index }: { item: KnowledgeQuestion; index: number }) {
  const radioName = useId();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = selectedIndex === item.correctIndex;
  const optionOffset = Array.from(item.question).reduce((sum, character) => sum + character.charCodeAt(0), 0) % item.options.length;
  const displayOrder = item.options.map((_, index) => (index + optionOffset) % item.options.length);

  return (
    <li>
      <fieldset className="knowledge-check-options">
        <legend className="knowledge-check-question">
          <span className="knowledge-check-number">{String(index + 1).padStart(2, "0")}</span>
          {item.question}
        </legend>
        {displayOrder.map((optionIndex) => {
          const option = item.options[optionIndex];
          return (
            <label className={`knowledge-check-option${selectedIndex === optionIndex ? " is-selected" : ""}${submitted && optionIndex === item.correctIndex ? " is-correct" : ""}`} key={option}>
              <input
                type="radio"
                name={radioName}
                value={optionIndex}
                checked={selectedIndex === optionIndex}
                onChange={() => {
                  setSelectedIndex(optionIndex);
                  setSubmitted(false);
                }}
              />
              <span>{option}</span>
            </label>
          );
        })}
      </fieldset>
      <button className="knowledge-check-submit" type="button" disabled={selectedIndex === null} onClick={() => setSubmitted(true)}>
        Check answer
      </button>
      {submitted && (
        <div className={`knowledge-check-feedback${isCorrect ? " is-correct" : " needs-review"}`} role="status" aria-live="polite">
          <strong>{isCorrect ? "Correct" : "Not quite"}</strong>
          <p>{item.feedback}</p>
        </div>
      )}
    </li>
  );
}

export function KnowledgeCheck({ questions }: { questions: KnowledgeQuestion[] }) {
  return (
    <aside className="knowledge-check" aria-label="Knowledge check">
      <div className="knowledge-check-heading">
        <p className="eyebrow">Knowledge check</p>
        <span>Ungraded self-check</span>
      </div>
      <ol className="knowledge-check-list">
        {questions.map((item, index) => <KnowledgeCheckItem item={item} index={index} key={item.question} />)}
      </ol>
    </aside>
  );
}
