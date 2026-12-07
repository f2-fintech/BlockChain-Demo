interface GuideCardProps {
  title: string;
  summary: string;
  trySteps: string[];
  takeaway: string;
  compact?: boolean;
}

export function GuideCard({
  title,
  summary,
  trySteps,
  takeaway,
  compact = false,
}: GuideCardProps) {
  if (compact) {
    return (
      <aside className="fintech-guide-card fintech-guide-banner">
        <div className="row">
          <div className="col-md-4">
            <div className="fintech-guide-label">Quick Guide</div>
            <h3>{title}</h3>
            <p className="fintech-guide-summary">{summary}</p>
          </div>
          <div className="col-md-4">
            <div className="fintech-guide-section">
              <strong>Try This:</strong>
              <ul>
                {trySteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-md-4">
            <div className="fintech-guide-takeaway">
              <strong>Key Takeaway:</strong> {takeaway}
            </div>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="fintech-guide-card">
      <div className="fintech-guide-label">Quick Guide</div>
      <h3>{title}</h3>
      <p className="fintech-guide-summary">{summary}</p>
      <div className="fintech-guide-section">
        <strong>Try This:</strong>
        <ul>
          {trySteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ul>
      </div>
      <div className="fintech-guide-takeaway">
        <strong>Key Takeaway:</strong> {takeaway}
      </div>
    </aside>
  );
}
