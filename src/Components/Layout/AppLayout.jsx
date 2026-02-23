export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-bgPrimary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute top-[-250px] right-[-200px]
        w-[500px] h-[500px]
        bg-accent/10 blur-[120px] rounded-full"
        />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
