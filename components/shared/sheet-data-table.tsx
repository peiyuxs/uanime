"use client";

import { useEffect, useState } from "react";

interface SheetRow {
  [key: string]: string;
}

interface SheetDataTableProps {
  sheetName?: string;
  className?: string;
}

const SHEET_ID = "1QUEuL86soUeJThQMXzJAnPK3mRlesp14m8a-KApIl6Y";

export default function SheetDataTable({
  sheetName = "major con trends（cosplay booths)",
  className = "",
}: SheetDataTableProps) {
  const [data, setData] = useState<SheetRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const url = `https://opensheet.elk.sh/${SHEET_ID}/${encodeURIComponent(sheetName)}`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`请求失败: ${response.status}`);
        }

        const jsonData = await response.json();
        setData(jsonData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "获取数据失败");
        console.error("获取 Google Sheet 数据失败:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [sheetName]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center p-8 ${className}`}>
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"></div>
        <span className="ml-3 text-gray-600">加载中...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`rounded-lg bg-red-50 p-4 text-red-600 ${className}`}>
        <p>错误: {error}</p>
        <p className="mt-2 text-sm">
          请确保 Google Sheet 已设为公开可查看
        </p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={`rounded-lg bg-gray-50 p-4 text-gray-600 ${className}`}>
        暂无数据
      </div>
    );
  }

  // 获取表头（第一行数据的所有键）
  const headers = Object.keys(data[0]);

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200 rounded-lg border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-gray-50">
              {headers.map((header) => (
                <td
                  key={`${rowIndex}-${header}`}
                  className="whitespace-nowrap px-6 py-4 text-sm text-gray-900"
                >
                  {row[header] || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
