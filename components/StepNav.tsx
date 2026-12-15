import Link from 'next/link';

interface StepLink {
  href: string;
  label: string;
}

interface StepNavProps {
  stepNumber: number;
  totalSteps?: number;
  prev?: StepLink;
  next?: StepLink;
}

export function StepNav({ stepNumber, totalSteps = 5, prev, next }: StepNavProps) {
  return (
    <div className="fintech-step-nav">
      <div className="fintech-step-nav-side">
        {prev ? (
          <Link className="fintech-step-btn" href={prev.href}>
            &larr; Previous: {prev.label}
          </Link>
        ) : (
          <Link className="fintech-step-btn" href="/">
            &larr; Overview
          </Link>
        )}
      </div>
      <span className="fintech-step-counter">
        Step {stepNumber} of {totalSteps}
      </span>
      <div className="fintech-step-nav-side fintech-step-nav-right">
        {next ? (
          <Link className="fintech-step-btn fintech-step-btn-primary" href={next.href}>
            Next: {next.label} &rarr;
          </Link>
        ) : (
          <Link className="fintech-step-btn fintech-step-btn-primary" href="/">
            Back to Overview &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}
