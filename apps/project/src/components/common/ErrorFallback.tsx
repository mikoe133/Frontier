import { Button, Result } from 'antd';
import { useTranslation } from 'react-i18next';

interface ErrorFallbackProps {
  error: Error | null;
  onReset?: () => void;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({ error, onReset }) => {
  const { t } = useTranslation();

  const handleReload = (): void => {
    if (onReset) {
      onReset();
    }
    window.location.reload();
  };

  return (
    <div className="flex items-center justify-center w-full h-screen">
      <Result
        status="error"
        title={t('error.title')}
        subTitle={t('error.subtitle')}
        extra={
          <Button type="primary" onClick={handleReload}>
            {t('error.reload')}
          </Button>
        }
      >
        {import.meta.env.DEV && error && (
          <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-left overflow-auto max-h-[200px]">
            <p className="font-mono text-sm text-red-600 dark:text-red-400">
              {error.message}
            </p>
            {error.stack && (
              <pre className="mt-2 font-mono text-xs text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                {error.stack}
              </pre>
            )}
          </div>
        )}
      </Result>
    </div>
  );
};

export default ErrorFallback;
