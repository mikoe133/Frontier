import { useEffect, useRef } from 'react';

/**
 * 动态设置 document.title，卸载时恢复原标题
 */
function useDocumentTitle(title: string): void {
  const previousTitle = useRef(document.title);

  useEffect(() => {
    document.title = title;

    return () => {
      document.title = previousTitle.current;
    };
  }, [title]);
}

export default useDocumentTitle;
