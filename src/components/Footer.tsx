export default function Footer() {
  return (
    <footer className="border-t bd-line py-10">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-[#1E5B45]" />
          <span className="text-[15.5px] font-semibold tracking-[-0.01em] t-ink">凯艺软件开发工作室</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="text-[11.5px] t-sub">
            &copy; {new Date().getFullYear()} 保留所有权利
          </span>
          <span className="text-[11.5px] t-sub">冀ICP备2026024383号-2</span>
        </div>
      </div>
    </footer>
  );
}
