import { useState, useEffect } from 'react';

/**
 * 防抖 hook — 延迟更新值，适用于搜索输入等场景
 * @param value 需要防抖的值
 * @param delay 延迟毫秒数，默认 300ms
 */
function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
