"use client"
import { useAuthStore } from "@/store/useAuthStore";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useVerifyEmail, useResendCode } from "@/hooks/mutations/useRegister";
import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// فصلنا الكومبوننت اللي جواه useSearchParams عشان متضربش مشكلة Suspense في الـ Server Components
function VerifyEmailForm() {
    const { mutate: verifyEmail, isPending, error, isSuccess } = useVerifyEmail();
    const searchParams = useSearchParams();

    // بندور على الإيميل من 3 أماكن: الـ URL، أو الـ Store، أو لو المستخدم فتحه جديد يكتبه
    const emailFromStore = useAuthStore((state) => state.user?.email);
    const emailFallback = searchParams.get("email");
    const initialEmail = emailFromStore || emailFallback || "";

    const [email, setEmail] = useState(initialEmail);
    const [otp, setOtp] = useState("");
    const [validationError, setValidationError] = useState("");
    const [resendSuccess, setResendSuccess] = useState(false);

    const { mutate: resendCode, isPending: isResending } = useResendCode();

    const router = useRouter();

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setValidationError("");

        if (!email) {
            setValidationError("Please enter your email address.");
            return;
        }

        if (otp.length !== 6) {
            setValidationError("Please enter the 6-digit code.");
            return;
        }

        verifyEmail({ email, otp }, {
            onSuccess: () => {
                setTimeout(() => {
                    router.push('/');
                }, 2000);
            }
        });
    };

    const getApiError = (): string => {
        if (!error) return "";
        const axiosError = error as any;
        return axiosError?.response?.data?.message || "Verification failed. Please try again.";
    };

    const handleResend = () => {
        setValidationError("");
        setResendSuccess(false);

        if (!email) {
            setValidationError("Please enter your email address to resend the code.");
            return;
        }

        resendCode(email, {
            onSuccess: () => {
                setResendSuccess(true);
            },
            onError: (err: any) => {
                setValidationError(err?.response?.data?.message || "Failed to resend code.");
            }
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-background dark:to-indigo-950/20 p-4 relative overflow-hidden">
            {/* Decorative Blobs */}
            <div className="absolute top-[20%] left-[-10%] w-72 h-72 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[20%] right-[-10%] w-72 h-72 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />

            <Card className="w-full max-w-md py-8 relative z-10 shadow-xl shadow-primary/5 border-border/50 bg-background/60 backdrop-blur-xl">
                <CardHeader className="text-center pb-6">
                    <CardTitle className="text-3xl font-bold tracking-tight text-foreground">Verify Your Email</CardTitle>
                    <CardDescription className="text-muted-foreground mt-2">
                        We've sent a 6-digit confirmation code to your email. Please enter it below to verify your account.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {/* Error UI */}
                    {(validationError || error) && (
                        <div className="mb-6 rounded-lg bg-destructive/10 p-3 text-center text-sm text-destructive">
                            {validationError || getApiError()}
                        </div>
                    )}

                    {/* Success UI */}
                    {isSuccess && (
                        <div className="mb-6 rounded-lg bg-green-500/10 p-3 text-center text-sm text-green-600 dark:text-green-400">
                            Email verified successfully! You can now login.
                        </div>
                    )}
                    
                    {/* Resend Success UI */}
                    {resendSuccess && !isSuccess && (
                        <div className="mb-6 rounded-lg bg-blue-500/10 p-3 text-center text-sm text-blue-600 dark:text-blue-400">
                            A new verification code has been sent to your email.
                        </div>
                    )}

                    <form className="flex flex-col space-y-6" onSubmit={handleVerify}>

                        {/* Email Field */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isPending || isSuccess}
                                required
                            />
                        </div>

                        {/* OTP Field */}
                        <Field className="flex flex-col w-full space-y-4 items-center pt-2">
                            <FieldLabel htmlFor="digits-only" className="sr-only">Verification Code</FieldLabel>
                            <InputOTP
                                id="digits-only"
                                maxLength={6}
                                pattern={REGEXP_ONLY_DIGITS}
                                containerClassName="justify-center"
                                value={otp}
                                onChange={(value) => setOtp(value)}
                                disabled={isPending || isSuccess}
                            >
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={0} className="w-10 h-10 text-lg rounded-md border" />
                                    <InputOTPSlot index={1} className="w-10 h-10 text-lg rounded-md border" />
                                    <InputOTPSlot index={2} className="w-10 h-10 text-lg rounded-md border" />
                                    <InputOTPSlot index={3} className="w-10 h-10 text-lg rounded-md border" />
                                    <InputOTPSlot index={4} className="w-10 h-10 text-lg rounded-md border" />
                                    <InputOTPSlot index={5} className="w-10 h-10 text-lg rounded-md border" />
                                </InputOTPGroup>
                            </InputOTP>
                        </Field>

                        <Button type="submit" className="w-full h-11 text-base" disabled={isPending || isSuccess || otp.length !== 6}>
                            {isPending ? "Verifying..." : "Verify Email"}
                        </Button>
                    </form>
                </CardContent>

                <CardFooter className="justify-center flex-col space-y-2">
                    <p className="text-sm text-muted-foreground text-center">
                        Didn't receive the code?{' '}
                        <button 
                            onClick={handleResend} 
                            disabled={isResending || isSuccess}
                            type="button" 
                            className="text-primary underline underline-offset-4 hover:text-primary/80 bg-transparent border-0 p-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isResending ? "Resending..." : "Resend code"}
                        </button>
                    </p>
                    <p className="text-sm text-muted-foreground mt-4 text-center">
                        <Link href="/login" className="text-primary underline underline-offset-4 hover:text-primary/80">
                            Back to login
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center p-4">Loading...</div>}>
            <VerifyEmailForm />
        </Suspense>
    );
}
