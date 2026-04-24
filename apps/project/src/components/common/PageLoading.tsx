import { Spin } from 'antd';

const PageLoading: React.FC = () => {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[200px]">
      <Spin size="large" />
    </div>
  );
};

export default PageLoading;
