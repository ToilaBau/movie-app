export default function CircularProgressBar({
  percent,
  size = 40,
  strokeWidth = 4,
  strokeColor,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
  strokeColor: string;
}) {
  const radius = size / 2 - strokeWidth;
  return (
    <div>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="font-bold"
      >
        <circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          stroke="white"
          strokeWidth={strokeWidth}
        />
        <circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={2 * Math.PI * radius}
          strokeDashoffset={
            2 * Math.PI * radius - (percent / 100) * 2 * Math.PI * radius
          }
          transform="rotate(-90)"
          style={{ transformOrigin: "center" }}
          strokeLinecap="round"
          fill="none"
        />
        <text
          x={size / 2}
          y={size / 2}
          fill="white"
          fontSize={16}
          dominantBaseline="central"
          textAnchor="middle"
        >
          {percent}
        </text>
      </svg>
    </div>
  );
}
