import { useEffect, useMemo, useRef, useState } from "react";

const questions = [
  {
    id: "occupation",
    eyebrow: "ABOUT YOU",
    title: "Which field best describes your work?",
    hint: "Choose the closest fit. The examples are only a guide.",
    multiple: false,
    options: [
      {
        value: "Technology & engineering",
        label: "Technology & engineering",
        description: "Software, AI, IT, hardware, product or engineering",
      },
      {
        value: "Finance",
        label: "Finance",
        description: "Banking, investing, insurance or accounting",
      },
      {
        value: "Healthcare & medicine",
        label: "Healthcare & medicine",
        description: "Physicians, nursing, dentistry, therapy or health services",
      },
      {
        value: "Legal, policy & compliance",
        label: "Legal, policy & compliance",
        description: "Law, legal services, compliance or public policy",
      },
      {
        value: "Consulting & business services",
        label: "Consulting & business services",
        description: "Consulting, advisory, operations, sales or real estate",
      },
      {
        value: "Creative, media & marketing",
        label: "Creative, media & marketing",
        description: "Design, advertising, content or entertainment",
      },
      {
        value: "Education & research",
        label: "Education & research",
        description: "Teaching, academia, science or R&D",
      },
      {
        value: "Other",
        label: "Another field or situation",
        description: "Government, nonprofit, retail, hospitality, student or retired",
      },
    ],
    otherLabel: "Your field or current situation",
    otherPlaceholder: "Tell us what best describes you",
  },
  {
    id: "sleepChallenges",
    eyebrow: "YOUR NIGHTS",
    title: "What most often gets in the way of better sleep?",
    hint: "Select all that apply.",
    multiple: true,
    options: [
      "Trouble falling asleep",
      "Waking during the night",
      "Waking too early",
      "Restless or light sleep",
      "Waking unrefreshed",
      "An irregular sleep schedule",
      "Stress or racing thoughts",
      "Other",
    ],
  },
  {
    id: "productPriority",
    eyebrow: "WHAT MATTERS MOST",
    title: "Which part of Somni matters most to you?",
    multiple: false,
    options: [
      "Personalization that improves over time",
      "Sound, light and scent working together",
      "Contactless sleep sensing",
      "Nothing to wear or manage",
      "A gentler, more restorative wake-up",
      "Other",
    ],
  },
];

const initialAnswers = {
  occupation: "",
  occupationOther: "",
  sleepChallenges: [],
  sleepChallengesOther: "",
  productPriority: "",
  productPriorityOther: "",
};

export function PostJoinSurvey({ open, email, onClose, onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const question = questions[step];

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStep(0);
      setAnswers(initialAnswers);
    }
  }, [open]);

  useEffect(() => {
    if (!open || step === 0) return undefined;
    const frame = requestAnimationFrame(() => {
      dialogRef.current?.querySelector(".survey-choice input")?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open, step]);

  const canContinue = useMemo(() => {
    const value = answers[question.id];
    if (question.multiple) {
      if (!value.length) return false;
      return !value.includes("Other") || answers[`${question.id}Other`].trim().length > 0;
    }
    if (!value) return false;
    return value !== "Other" || answers[`${question.id}Other`].trim().length > 0;
  }, [answers, question]);

  if (!open) return null;

  function selectOption(option) {
    setAnswers((current) => {
      if (!question.multiple) return { ...current, [question.id]: option };
      const selected = current[question.id];
      const next = selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option];
      return { ...current, [question.id]: next };
    });
  }

  function continueSurvey() {
    if (!canContinue) return;
    if (step < questions.length - 1) {
      setStep((current) => current + 1);
      return;
    }
    onComplete(answers);
  }

  const selectedValues = question.multiple ? answers[question.id] : [answers[question.id]];
  const otherSelected = selectedValues.includes("Other");

  return (
    <div className="survey-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section
        className="survey-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="survey-title"
        aria-describedby="survey-description"
      >
        <header className="survey-dialog__header">
          <div>
            <p className="survey-progress">{String(step + 1).padStart(2, "0")} / 03</p>
            <p className="survey-email">You’re on the list · {email}</p>
          </div>
          <button className="survey-close" ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close survey">×</button>
        </header>

        <div className="survey-progress-track" aria-hidden="true"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>

        <div className="survey-question" key={question.id}>
          <p className="survey-eyebrow">{question.eyebrow}</p>
          <h2 id="survey-title">{question.title}</h2>
          <p className="survey-hint" id="survey-description">{question.hint || "Choose one."}</p>

          <div className="survey-choices" role={question.multiple ? "group" : "radiogroup"} aria-label={question.title}>
            {question.options.map((option) => {
              const optionValue = typeof option === "string" ? option : option.value;
              const optionLabel = typeof option === "string" ? option : option.label;
              const optionDescription = typeof option === "string" ? "" : option.description;
              const selected = selectedValues.includes(optionValue);
              return (
                <label className={`survey-choice${optionDescription ? " has-description" : ""}${selected ? " is-selected" : ""}`} key={optionValue}>
                  <input
                    type={question.multiple ? "checkbox" : "radio"}
                    name={question.id}
                    checked={selected}
                    onChange={() => selectOption(optionValue)}
                  />
                  <span className="survey-choice__copy">
                    <span className="survey-choice__title">{optionLabel}</span>
                    {optionDescription && <small>{optionDescription}</small>}
                  </span>
                  <i aria-hidden="true">{question.multiple ? "✓" : "•"}</i>
                </label>
              );
            })}
          </div>

          {otherSelected && (
            <label className="survey-other">
              <span>{question.otherLabel || "Tell us a little more"}</span>
              <input
                type="text"
                value={answers[`${question.id}Other`]}
                onChange={(event) => setAnswers((current) => ({ ...current, [`${question.id}Other`]: event.target.value }))}
                placeholder={question.otherPlaceholder || "Type your answer"}
                autoFocus
              />
            </label>
          )}
        </div>

        <footer className="survey-actions">
          <button className="survey-skip" type="button" onClick={onClose}>Maybe later</button>
          <div>
            {step > 0 && <button className="survey-back" type="button" onClick={() => setStep((current) => current - 1)}>Back</button>}
            <button className="survey-next" type="button" onClick={continueSurvey} disabled={!canContinue}>
              {step === questions.length - 1 ? "Finish" : "Continue"}<span aria-hidden="true">›</span>
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
