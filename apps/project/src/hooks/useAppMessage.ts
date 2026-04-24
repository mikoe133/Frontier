import { App } from 'antd';

/**
 * 封装 Ant Design 5 的 App.useApp() 消息 API
 * 必须在 <AntdApp> 包裹内使用
 *
 * 用法：
 * const { success, error, warning, info, notify, modal } = useAppMessage();
 * success('操作成功');
 * error('操作失败');
 * notify({ message: '通知标题', description: '通知内容' });
 */
function useAppMessage() {
  const { message, notification, modal } = App.useApp();

  return {
    success: (content: string) => message.success(content),
    error: (content: string) => message.error(content),
    warning: (content: string) => message.warning(content),
    info: (content: string) => message.info(content),
    notify: notification,
    modal,
    message,
  };
}

export default useAppMessage;
