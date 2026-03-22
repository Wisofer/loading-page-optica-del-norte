export function PageBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute -top-24 right-[-8%] h-[min(52vw,28rem)] w-[min(62vw,34rem)] rounded-[55%_45%_48%_52%] bg-primary/[0.22] blur-[100px] dark:bg-primary/[0.28]" />
      <div className="absolute left-[-12%] top-[22%] h-[min(48vw,24rem)] w-[min(52vw,26rem)] rounded-[45%_55%_52%_48%] bg-sky-500/[0.14] blur-[90px] dark:bg-sky-400/[0.12]" />
      <div className="absolute bottom-[8%] right-[5%] h-[min(42vw,20rem)] w-[min(48vw,22rem)] rounded-[52%_48%_45%_55%] bg-primary/[0.14] blur-[85px] dark:bg-primary/[0.18]" />
      <div className="absolute left-[18%] top-[55%] h-[min(38vw,18rem)] w-[min(44vw,20rem)] rounded-[48%_52%_55%_45%] bg-sky-600/[0.1] blur-[75px] dark:bg-sky-500/[0.1]" />
    </div>
  );
}
