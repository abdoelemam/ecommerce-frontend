'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useFormik } from 'formik';
import { registerSchema } from '../../../utils/validationSchemas';
import { useRegister } from '../../../hooks/mutations/useRegister';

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
import { useAuthStore } from '@/store/useAuthStore';

export default function RegisterPage() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  // الـ mutation hook — بيتعامل مع الـ API call
  const { mutate: register, isPending, error } = useRegister();

  // Formik — بيدير الـ form state والـ validation
  const formik = useFormik({
    // القيم الابتدائية — لازم تطابق الـ backend
    initialValues: {
      username: '',
      email: '',
      password: '',
      cpassword: '',     // الـ backend بيستنى cpassword مش passwordConfirm
      phone: '',
      gender: '',        // male أو female
    },

    // الـ validation schema من Yup
    validationSchema: registerSchema,

    // اللي بيحصل لما نعمل submit
    onSubmit: (values) => {
      register(values, {
        onSuccess: () => {
          router.push(`/verifyemail?email=${values.email}`); // لو نجح، روح لصفحة التفعيل
        },
      });
    },
  });

  // استخراج رسالة الخطأ من الـ API
  const getApiError = (): string => {
    if (!error) return '';
    const axiosError = error as any;
    return axiosError?.response?.data?.message || 'Registration failed. Please try again.';

  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-background dark:to-indigo-950/20 p-4 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />

      <Card className="w-full max-w-md relative z-10 shadow-xl shadow-primary/5 border-border/50 bg-background/60 backdrop-blur-xl">
        {/* Card Header */}
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-bold tracking-tight text-foreground">Create Account</CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            Join AURORA and start shopping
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
            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username">Full Name</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="John Doe"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched.username && !!formik.errors.username}
              />
              {formik.touched.username && formik.errors.username && (
                <p className="text-sm text-destructive">{formik.errors.username}</p>
              )}
            </div>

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

            {/* Phone Field */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="01012345678"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched.phone && !!formik.errors.phone}
              />
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-sm text-destructive">{formik.errors.phone}</p>
              )}
            </div>

            {/* Gender Field */}
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                name="gender"
                value={formik.values.gender}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {formik.touched.gender && formik.errors.gender && (
                <p className="text-sm text-destructive">{formik.errors.gender}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Min. 8 characters"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched.password && !!formik.errors.password}
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-sm text-destructive">{formik.errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <Label htmlFor="cpassword">Confirm Password</Label>
              <Input
                id="cpassword"
                name="cpassword"
                type="password"
                placeholder="Re-enter your password"
                value={formik.values.cpassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched.cpassword && !!formik.errors.cpassword}
              />
              {formik.touched.cpassword && formik.errors.cpassword && (
                <p className="text-sm text-destructive">{formik.errors.cpassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
        </CardContent>

        {/* Footer — لينك اللوجين */}
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-primary underline underline-offset-4 hover:text-primary/80">
              Sign In
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
