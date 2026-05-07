'use client';
import { useForm, SubmitHandler, FormProvider } from 'react-hook-form';
import { useFetch } from '@/lib/postiz-helpers/utils/custom.fetch';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMemo, useState } from 'react';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { ForgotReturnPasswordDto } from '@gitroom/nestjs-libraries/dtos/auth/forgot-return.password.dto';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
type Inputs = {
  password: string;
  repeatPassword: string;
  token: string;
};
export function ForgotReturn({ token }: { token: string }) {
  const [loading, setLoading] = useState(false);
  const t = useT();
  const [state, setState] = useState(false);
  const form = useForm<Inputs>({
    mode: 'onChange',
    defaultValues: {
      token,
    },
  });
  const fetchData = useFetch();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    const { reset } = await (
      await fetchData('/auth/forgot-return', {
        method: 'POST',
        body: JSON.stringify({
          ...data,
        }),
      })
    ).json();
    setState(true);
    if (!reset) {
      form.setError('password', {
        type: 'manual',
        message: t('password_reset_link_expired', 'Your password reset link has expired. Please try again.'),
      });
      return false;
    }
    setLoading(false);
  };
  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit as any)}>
        <div>
          <h1 className="text-3xl font-bold text-start mb-4 cursor-pointer">
            {t('forgot_password_1', 'Forgot Password')}
          </h1>
        </div>
        {!state ? (
          <>
            <div className="space-y-4 text-textColor flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[14px] font-[500]">{t('label_new_password', 'New Password')}</label>
                <Input
                  {...form.register('password')}
                  type="password"
                  placeholder={t('label_password', 'Password')}
                  className={form.formState.errors.password ? 'border-red-500' : ''}
                />
                {form.formState.errors.password && <span className="text-red-500 text-xs">{form.formState.errors.password.message}</span>}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[14px] font-[500]">{t('label_repeat_password', 'Repeat Password')}</label>
                <Input
                  {...form.register('repeatPassword')}
                  type="password"
                  placeholder={t('label_repeat_password', 'Repeat Password')}
                  className={form.formState.errors.repeatPassword ? 'border-red-500' : ''}
                />
                {form.formState.errors.repeatPassword && <span className="text-red-500 text-xs">{form.formState.errors.repeatPassword.message}</span>}
              </div>
            </div>
            <div className="text-center mt-6">
              <div className="w-full flex">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading && <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
                  {t('change_password', 'Change Password')}
                </Button>
              </div>

            </div>
          </>
        ) : (
          <>
            <div className="text-start mt-6">
              {t(
                'we_successfully_reset_your_password_you_can_now_login_with_your',
                'We successfully reset your password. You can now login with your'
              )}
            </div>

          </>
        )}
      </form>
    </FormProvider>
  );
}
