import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Button from "../../shared/components/Button";
import Stage from "./stage/Stage";
import { usePlayheadController } from "./stage/usePlayhead";
import { useSectionTarget } from "./stage/useSectionTarget";
import Section from "./reading/Section";
import AmberTransition from "../pathfinding/AmberTransition";
import { usePathfindingCopy } from "../pathfinding/copy";
import ProgressRail from "./reading/ProgressRail";
import { sections, useIntroContent } from "./data";
import { fill } from "../../../a11y/i18n";
import { useCourse, useStage } from "../../core/CourseContext";
import type { AnswerRecord } from "../../core/CourseProgress";
import { IntroStage } from "../../core/Stage";
import "./intro.css";

/* The intro page: split stage (Brief 2, Part 2), reading column with
   eight sections, questions and flashcards, and the Start Week 1 gate. */

const TOTAL_QUESTIONS = sections.filter((s) => s.question).length;

export default function Intro() {
  const { omoship, progress } = useCourse();
  const stage = useStage(IntroStage);
  const { copy, closingStats, sections: localSections } = useIntroContent();
  const transitionCopy = usePathfindingCopy().transition;
  const controller = usePlayheadController();
  const readingRef = useRef<HTMLDivElement>(null);
  const currentIndex = useSectionTarget(controller, readingRef);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>(() =>
    stage.answers(progress),
  );
  const [reachedEnd, setReachedEnd] = useState(false);
  const [transition, setTransition] = useState<{ x: number; y: number; r: number } | null>(null);

  const onAnswer = useCallback((questionId: string, chosen: string, correct: boolean) => {
    const record: AnswerRecord = { chosen, correct, answeredAt: Date.now() };
    stage.recordAnswer(progress, questionId, record);
    setAnswers((prev) => ({ ...prev, [questionId]: record }));
  }, [progress, stage]);

  const answeredIds = useMemo(() => new Set(Object.keys(answers)), [answers]);
  const answeredCount = sections.filter((s) => s.question && answers[s.question.id]).length;
  const remaining = TOTAL_QUESTIONS - answeredCount;
  const complete = remaining === 0;

  useEffect(() => {
    if (currentIndex === sections.length - 1) setReachedEnd(true);
  }, [currentIndex]);

  useEffect(() => {
    if (reachedEnd && complete) stage.complete(progress);
  }, [reachedEnd, complete, progress, stage]);

  return (
    <div className="intro-page">
      <div className="intro-stage-col">
        <div className="intro-stage-sticky">
          <Stage controller={controller} label={copy.stageLabel} />
        </div>
      </div>

      <div className="intro-reading" ref={readingRef}>
        <ProgressRail currentIndex={currentIndex} answeredIds={answeredIds} />
        <div className="intro-reading-inner">
          <h1 className="intro-title">{copy.pageTitle}</h1>

          {localSections.map((section, i) => (
            <Section
              key={section.id}
              section={section}
              index={i}
              answer={section.question ? answers[section.question.id] : undefined}
              onAnswer={onAnswer}
            />
          ))}

          <dl className="closing-stats">
            {closingStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="intro-footer">
            <Button
              disabled={!complete}
              onClick={(e) => {
                if (!complete) return;
                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                setTransition({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                  r: Math.hypot(rect.width, rect.height) / 2,
                });
              }}
            >
              {complete
                ? copy.startButton
                : `${copy.startDisabled} · ${fill(copy.remainingTemplate, { count: remaining })}`}
            </Button>
          </div>
        </div>
      </div>

      {transition && (
        <AmberTransition origin={transition} to={omoship.nextPath(stage)} copy={transitionCopy} />
      )}
    </div>
  );
}
