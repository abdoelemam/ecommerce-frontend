'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useFormik } from 'formik';
import { loginSchema } from '../../../utils/validationSchemas';
import { useLogin } from '../../../hooks/mutations/useLogin';

// shadcn/ui components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

export default function LoginPage() {
  const router = useRouter();

  // الـ mutation hook — بيتعامل مع الـ API call
  const { mutate: login, isPending, error } = useLogin();

  // Formik — بيدير الـ form state والـ validation
  const formik = useFormik({
    // القيم الابتدائية — email و password بس
    initialValues: {
      email: '',
      password: '',
    },

    // الـ validation schema من Yup
    validationSchema: loginSchema,

    // اللي بيحصل لما نعمل submit
    onSubmit: (values) => {
      login(values, {
        onSuccess: (data: any) => {
          const userRole = data?.data?.user?.role?.toLowerCase();
          if (userRole === "admin") {
            router.push('/admin');
          } else {
            router.push('/');
          }
        },
        onError: (err: any) => {
          const errorMessage = err?.response?.data?.message || '';
          
          // لو الخطأ بيقول إن الحساب محتاج تفعيل، حوله فوراً لصفحة التفعيل مع الإيميل
          if (errorMessage.toLowerCase().includes('verify your email')) {
            router.push(`/verifyemail?email=${values.email}`);
          }
        }
      });
    },
  });

  // استخراج رسالة الخطأ من الـ API
  const getApiError = (): string => {
    if (!error) return '';
    const axiosError = error as any;
    return axiosError?.response?.data?.message || 'Login failed. Please try again.';
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-background dark:to-indigo-950/20 p-4 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />

      <Card className="w-full max-w-md relative z-10 shadow-xl shadow-primary/5 border-border/50 bg-background/60 backdrop-blur-xl">
        {/* Card Header */}
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-bold tracking-tight text-foreground">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            Sign in to your AURORA account
          </CardDescription>
        </CardHeader>

        {/* Card Content — الفورم */}
        <CardContent>
          {/* API Error Message */}
          {error && (
            <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-center text-sm text-destructive">
              {getApiError()}
            </div>
          )}

          <form onSubmit={formik.handleSubmit} className="space-y-4" noValidate>
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched.email && !!formik.errors.email}
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-sm text-destructive">{formik.errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-sm text-primary underline-offset-4 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched.password && !!formik.errors.password}
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-sm text-destructive">{formik.errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </CardContent>

        {/* Footer — لينك الريجيستر */}
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-primary underline underline-offset-4 hover:text-primary/80">
              Create Account
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
