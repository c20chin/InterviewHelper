interface TopicProgressBarProps {
  percentage: number;
}

export default function TopicProgressBar({ percentage }: TopicProgressBarProps) {
  return (
    <div className="w-full bg-slate-200 rounded-full h-2.5">
      <div
        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
