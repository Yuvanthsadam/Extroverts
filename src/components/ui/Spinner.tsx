interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-4 w-4 border-2",
  md: "h-5 w-5 border-2",
  lg: "h-6 w-6 border-[3px]",
};

export default function Spinner({
  size = "md",
  className = "",
}: SpinnerProps) {
  return (
    <span
      aria-label="Loading"
      role="status"
      className={`
        inline-block
        animate-spin
        rounded-full
        border-white
        border-t-transparent
        ${sizeClasses[size]}
        ${className}
      `}
    />
  );
}