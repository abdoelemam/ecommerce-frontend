"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForgotPassword } from "@/hooks/mutations/useForgotPassword";
import { useResetPassword } from "@/hooks/mutations/useResetPassword";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MoveLeft, Lock, Mail, KeyRound } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");

  const { mutate: forgotPassword, isPending: isSending } = useForgotPassword();
  const { mutate: resetPassword, isPending: isResetting } = useResetPassword();

  const { register: reqRegister, handleSubmit: reqSubmit, formState: { errors: reqErrors } } = useForm<{ email: string }>();
  const { register: resRegister, handleSubmit: resSubmit, formState: { errors: resErrors }, watch } = useForm<{ otp: string; newPassword: string; confirmPassword: string }>();

  const pass = watch("newPassword");

  const onRequestCode = (data: { email: string }) => {
    forgotPassword(data, {
      onSuccess: () => {
        setEmail(data.email);
        setStep(2);
      }
    });
  };

  const onResetPassword = (data: any) => {
    resetPassword({
      email,
      otp: data.otp,
      newPassword: data.newPassword
    }, {
      onSuccess: () => {
        router.push("/login?reset=success");
      }
    });
  };

  return (
    <div className="flex flex-col space-y-2 text-center max-w-sm w-full mx-auto p-4 py-12 md:py-8 lg:p-0 relative">
      <Link href="/login" className="absolute -top-12 left-0 text-sm font-medium text-muted-foreground hover:text-foreground flex items-center transition-colors">
        <MoveLeft className="w-4 h-4 mr-2" /> Back to login
      </Link>

      <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        {step === 1 ? <Mail className="w-6 h-6 text-primary" /> : <KeyRound className="w-6 h-6 text-primary" />}
      </div>
      
      <h1 className="text-2xl font-semibold tracking-tight">
        {step === 1 ? "Forgot Password?" : "Reset Password"}
      </h1>
      <p className="text-sm text-muted-foreground pb-6">
        {step === 1 
          ? "Enter your email address and we'll send you a recovery code." 
          : `Enter the code sent to ${email} and your new password.`}
      </p>

      {/* STEP 1: REQUEST OTP */}
      {step === 1 && (
        <form onSubmit={reqSubmit(onRequestCode)} className="space-y-4 text-left">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium leading-none">Email Address</label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              className="h-11 rounded-lg"
              {...reqRegister("email", { 
                required: "Email is required", 
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } 
              })}
            />
            {reqErrors.email && <p className="text-xs text-destructive">{reqErrors.email.message}</p>}
          </div>

          <Button type="submit" disabled={isSending} className="w-full h-11 rounded-lg font-bold">
            {isSending ? "Sending..." : "Send Reset Code"}
          </Button>
        </form>
      )}

      {/* STEP 2: RESET PASSWORD */}
      {step === 2 && (
        <form onSubmit={resSubmit(onResetPassword)} className="space-y-4 text-left">
          <div className="space-y-2">
            <label htmlFor="otp" className="text-sm font-medium leading-none">Recovery Code (OTP)</label>
            <Input
              id="otp"
              placeholder="123456"
              className="h-11 rounded-lg font-mono tracking-widest text-center text-lg"
              {...resRegister("otp", { required: "OTP is required" })}
            />
            {resErrors.otp && <p className="text-xs text-destructive">{resErrors.otp.message}</p>}
          </div>

          <div className="space-y-2 pt-2">
            <label htmlFor="newPassword" className="text-sm font-medium leading-none">New Password</label>
            <Input
              id="newPassword"
              type="password"
              placeholder="••••••••"
              className="h-11 rounded-lg"
              {...resRegister("newPassword", { 
                required: "New password is required",
                minLength: { value: 6, message: "Minimum 6 characters" }
              })}
            />
            {resErrors.newPassword && <p className="text-xs text-destructive">{resErrors.newPassword.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium leading-none">Confirm Password</label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              className="h-11 rounded-lg"
              {...resRegister("confirmPassword", { 
                required: "Confirm password is required",
                validate: value => value === pass || "Passwords do not match"
              })}
            />
            {resErrors.confirmPassword && <p className="text-xs text-destructive">{resErrors.confirmPassword.message}</p>}
          </div>

          <Button type="submit" disabled={isResetting} className="w-full h-11 rounded-lg font-bold mt-4">
            {isResetting ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      )}
    </div>
  );
}
