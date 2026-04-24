import { useTranslation } from 'react-i18next';
import useOnlineStatus from '@/hooks/useOnlineStatus';

const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { t } = useTranslation();

  if (isOnline) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-50 bg-amber-500 text-white text-center py-2 text-sm">
      {t('offline.message')}
    </div>
  );
};

export default OfflineBanner;
