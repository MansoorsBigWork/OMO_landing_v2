import { useId, useMemo } from "react";
import type { IntroQuestion } from "../data";
import { useIntroContent } from "../data";
import { fill } from "../../../../a11y/i18n";
import type { AnswerRecord } from "../../../core/CourseProgress";
import { useCourse } from "../../../core/CourseContext";
import { seededShuffle } from "../../../shared/lib/shuffle";

/* One question per section. Radio behaviour restyled from the 21st.dev
   Question Tool starting point to OMO tokens: selection answers at once,
   the chosen option outlines in amber, the correct option fills with the
   blue tint, and the explanation slides in. Wrong answers are recorded,
   never penalised, and there is no second try. */

interface QuestionProps {
  question: IntroQuestion;
  number: number;
  answer?: AnswerRecord;
  onAnswer: (questionId: string, chosen: string, correct: boolean) => void;
}

export default function Question({ question, number, answer, onAnswer }: QuestionProps) {
  const { copy } = useIntroContent();
  const { progress } = useCourse();
  const name = useId();
  const answered = answer !== undefined;
  /* Shuffled per student and question, so the right answer is not always in the same slot */
  const options = useMemo(
    () => seededShuffle(question.options, `${progress.userId}:${question.id}`),
    [question, progress],
  );

  return (
    <fieldset className="question" data-answered={answered || undefined}>
      <legend>
        <span className="question-number">{fill(copy.questionLabel, { n: number })}</span>
        {question.prompt}
      </legend>
      <div className="question-options">
        {options.map((opt, i) => {
          const chosen = answer?.chosen === opt.id;
          const correct = opt.id === question.correctId;
          const cls = [
            "q-option",
            answered && chosen ? "is-chosen" : "",
            answered && correct ? "is-correct" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <label key={opt.id} className={cls}>
              <input
                type="radio"
                name={name}
                value={opt.id}
                checked={chosen}
                disabled={answered && !chosen}
                onChange={() => {
                  if (!answered) onAnswer(question.id, opt.id, correct);
                }}
              />
              <span className="q-letter" aria-hidden="true">
                {copy.optionLetters[i]}
              </span>
              <span className="q-label">{opt.label}</span>
            </label>
          );
        })}
      </div>
      <div className="q-reveal" aria-live="polite">
        {answered && (
          <p className="q-explanation">
            <strong>{answer.correct ? copy.correctLabel : copy.incorrectLabel}</strong>{" "}
            {question.explanation}
          </p>
        )}
      </div>
    </fieldset>
  );
}
