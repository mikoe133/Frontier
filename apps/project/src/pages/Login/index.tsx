import { Form, Input, Button, Card } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/store/store';
import { setCredentials } from '@/store/slices/authSlice';
import useAppMessage from '@/hooks/useAppMessage';

interface LoginFormValues {
  username: string;
  password: string;
}

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { success, error } = useAppMessage();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/';

  const handleSubmit = async (values: LoginFormValues): Promise<void> => {
    try {
      // TODO: 替换为真实的登录 API 调用
      // const response = await useAppRequest.onPost('/auth/login', values);
      const mockResponse = {
        token: 'mock-jwt-token',
        user: { id: '1', username: values.username },
      };

      dispatch(setCredentials(mockResponse));
      success(t('auth.loginSuccess'));
      navigate(from, { replace: true });
    } catch {
      error(t('auth.loginFailed'));
    }
  };

  return (
    <div className="flex items-center justify-center w-full h-screen bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">
          {t('auth.loginTitle')}
        </h2>
        <Form<LoginFormValues>
          name="login"
          onFinish={(values) => void handleSubmit(values)}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: t('auth.usernameRequired') }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder={t('auth.usernamePlaceholder')}
            />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: t('auth.passwordRequired') }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder={t('auth.passwordPlaceholder')}
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              {t('auth.loginButton')}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
