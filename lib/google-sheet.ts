// Google Sheet 数据获取工具
// 使用 opensheet.elk.sh 免费服务，无需后端

const SHEET_ID = "1QUEuL86soUeJThQMXzJAnPK3mRlesp14m8a-KApIl6Y";

// 默认工作表名称，可以根据需要修改
const DEFAULT_SHEET_NAME = "major con trends（cosplay booths)";

export interface SheetRow {
  [key: string]: string;
}

/**
 * 从 Google Sheet 获取数据
 * @param sheetName - 工作表名称（默认为 "Sheet1"）
 * @returns Promise<SheetRow[]> - 表格数据数组
 */
export async function getSheetData(sheetName: string = DEFAULT_SHEET_NAME): Promise<SheetRow[]> {
  try {
    const url = `https://opensheet.elk.sh/${SHEET_ID}/${encodeURIComponent(sheetName)}`;
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // 每 1 小时重新验证一次数据
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch sheet data: ${response.status}`);
    }

    const data = await response.json();
    return data as SheetRow[];
  } catch (error) {
    console.error("Error fetching Google Sheet data:", error);
    return [];
  }
}

/**
 * 获取特定工作表的数据（使用 gid）
 * 注意：opensheet.elk.sh 使用工作表名称而非 gid
 * @param sheetName - 工作表名称
 */
export async function getSheetByName(sheetName: string): Promise<SheetRow[]> {
  return getSheetData(sheetName);
}
