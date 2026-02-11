import SheetDataTable from "@/components/shared/sheet-data-table";

export const metadata = {
  title: "Google Sheet 数据展示",
  description: "展示从 Google Sheet 同步的数据",
};

export default function SheetPage() {
  return (
    <div className="z-10 w-full max-w-4xl px-5 xl:px-0">
      <h1 className="mb-8 bg-gradient-to-br from-black to-stone-500 bg-clip-text text-center font-display text-4xl font-bold tracking-[-0.02em] text-transparent drop-shadow-sm md:text-5xl">
        Google Sheet 数据
      </h1>
      <p className="mb-8 text-center text-gray-500">
        数据实时从 Google Sheet 同步
      </p>

      {/* 工作表 1: major con trends（cosplay booths) */}
      <h2 className="mb-4 text-xl font-semibold text-gray-700">
        Major Con Trends (Cosplay Booths)
      </h2>
      <SheetDataTable sheetName="major con trends（cosplay booths)" className="mb-8 shadow-lg" />

      {/* 工作表 2: 2026(SG) */}
      <h2 className="mb-4 text-xl font-semibold text-gray-700">
        2026 (SG)
      </h2>
      <SheetDataTable sheetName="2026(SG)" className="shadow-lg" />

      <div className="mt-8 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
        <h3 className="mb-2 font-semibold">使用说明：</h3>
        <ul className="list-inside list-disc space-y-1">
          <li>确保 Google Sheet 已设为公开可查看</li>
          <li>修改 sheetName 参数可以切换不同的工作表</li>
          <li>数据每 60 秒自动刷新</li>
        </ul>
      </div>
    </div>
  );
}
