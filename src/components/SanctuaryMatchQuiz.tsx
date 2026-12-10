import { useMemo, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, ROOMS } from '../data/hotelData';
import { Room } from '../types/hotel';
import { formatPHP, recommendRoomFromAnswers } from '../utils/bookingLogic';

interface SanctuaryMatchQuizProps {
  onBookRecommendedRoom: (room: Room) => void;
  onViewRoomDetails: (room: Room) => void;
}

export function SanctuaryMatchQuiz({
  onBookRecommendedRoom,
  onViewRoomDetails,
}: SanctuaryMatchQuizProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[stepIndex];

  const recommendation = useMemo(() => {
    if (!completed) return null;
    return recommendRoomFromAnswers(answers, QUIZ_QUESTIONS, ROOMS);
  }, [answers, completed]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);
    if (stepIndex < QUIZ_QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (completed) {
      setCompleted(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
  };

  const progressPercent = completed
    ? 100
    : Math.round(((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  return (
    <section
      id="sanctuary-match"
      className="scroll-mt-16 border-b border-[#183A28]/10 bg-[#FEF9F0] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#111814] lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
            SANCTUARY MATCH
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
            Find Your Ideal Suite in Three Questions.
          </h2>
        </div>

        <div className="mt-10 rounded-sm border border-[#183A28]/15 bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#FEF9F0]/15 dark:bg-[#17221C]">
          {/* Progress Header */}
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#7A5230] uppercase dark:text-[#C5A059]">
              {completed
                ? 'Your Sanctuary Recommendation'
                : `Question ${stepIndex + 1} of ${QUIZ_QUESTIONS.length}: ${
                    currentQuestion.prompt
                  }`}
            </p>
            <span className="shrink-0 text-xs font-medium tabular-nums text-[#56544D] dark:text-[#CFC9BC]">
              {progressPercent}%
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#183A28]/10 dark:bg-[#FEF9F0]/10"
          >
            <div
              className="h-full bg-[#183A28] transition-all duration-300 dark:bg-[#C5A059]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!completed ? (
            <div className="mt-8">
              <h3 className="font-editorial text-2xl font-semibold text-[#183A28] sm:text-3xl dark:text-[#FEF9F0]">
                {currentQuestion.prompt}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-3.5">
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        handleSelectOption(currentQuestion.id, option.id)
                      }
                      className={`flex min-h-[64px] w-full flex-col items-start justify-center rounded-sm border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C5A059] ${
                        isSelected
                          ? 'border-[#183A28] bg-[#183A28]/8 dark:border-[#C5A059] dark:bg-[#C5A059]/12'
                          : 'border-[#183A28]/15 bg-[#FEF9F0]/60 hover:border-[#C5A059] hover:bg-[#FEF9F0] dark:border-[#FEF9F0]/15 dark:bg-[#111814]/60 dark:hover:border-[#C5A059] dark:hover:bg-[#111814]'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#183A28] sm:text-base dark:text-[#FEF9F0]">
                        {option.label}
                      </span>
                      <span className="mt-1 text-xs text-[#56544D] dark:text-[#CFC9BC]">
                        {option.hint}
                      </span>
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#56544D] uppercase hover:text-[#183A28] dark:text-[#CFC9BC] dark:hover:text-[#FEF9F0]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Question</span>
                </button>
              )}
            </div>
          ) : (
            recommendation && (
              <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="overflow-hidden rounded-sm border border-[#183A28]/12 md:col-span-5 dark:border-[#FEF9F0]/12">
                  <img
                    src={recommendation.room.image}
                    alt={recommendation.room.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="md:col-span-7">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                    {recommendation.room.code} · {recommendation.room.capacityLabel}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-3xl font-semibold text-[#183A28] dark:text-[#FEF9F0]">
                    {recommendation.room.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-[#183A28] dark:text-[#E6C987]">
                    {formatPHP(recommendation.room.ratePerNight)} / night
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#1B1C18]/85 sm:text-base dark:text-[#FEF9F0]/85">
                    {recommendation.reason}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onBookRecommendedRoom(recommendation.room)}
                      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-sm bg-[#183A28] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#FEF9F0] uppercase transition-colors hover:bg-[#224F37] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
                    >
                      BOOK THIS ROOM
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewRoomDetails(recommendation.room)}
                      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-sm border border-[#183A28]/25 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#183A28] uppercase transition-colors hover:border-[#183A28] dark:border-[#FEF9F0]/25 dark:text-[#FEF9F0]"
                    >
                      VIEW DETAILS
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-semibold tracking-[0.12em] text-[#56544D] uppercase hover:text-[#183A28] dark:text-[#CFC9BC] dark:hover:text-[#FEF9F0]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Retake Quiz</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
