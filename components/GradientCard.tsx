export default function GradientCard({ children }: any) {
  return (
    <div className="relative rounded-xl p-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 animate-gradient border-none shadow-lg">
      <div className="rounded-xl bg-[#14171c] p-6 h-full w-full">
        {children}
      </div>
    </div>
  );
}
