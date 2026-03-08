interface ProgressStepsProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressSteps({ currentStep, totalSteps }: ProgressStepsProps) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-1 flex-1 rounded-full transition-all ${
            index < currentStep
              ? "bg-[#FF6B00]"
              : "bg-[#2a2a2a]"
          }`}
        />
      ))}
    </div>
  );
}
