import { useEffect } from 'react';

/**
 * Lớp vỏ tái sử dụng cho một hồ sơ vụ án.
 *
 * `Markup` chứa cấu trúc giao diện của hồ sơ.
 * `initCase` khởi tạo hành vi sau khi React đã gắn DOM và có thể trả về hàm dọn dẹp.
 * Hồ sơ khác có thể truyền markup + bộ khởi tạo khác mà không cần sao chép khung.
 */
export default function CaseInvestigation({ markup: Markup, initCase }) {
  useEffect(() => {
    if (!initCase) return undefined;
    const cleanup = initCase();
    return typeof cleanup === 'function' ? cleanup : undefined;
  }, [initCase]);

  return <Markup />;
}
