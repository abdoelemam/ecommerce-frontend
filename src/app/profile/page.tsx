"use client";

import { useProfile, useUpdateProfile, useChangePassword } from "@/hooks/queries/useProfile";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ShieldCheck, User as UserIcon } from "lucide-react";
import { useTranslation } from "@/i18n/LocaleProvider";

const updateProfileSchema = Yup.object().shape({
  fname: Yup.string().min(2, "Must be at least 2 characters").max(20, "Must be 20 characters or less").optional(),
  lname: Yup.string().min(2, "Must be at least 2 characters").max(20, "Must be 20 characters or less").optional(),
  phone: Yup.string().min(10, "Phone must be at least 10 digits").optional(),
  gender: Yup.string().oneOf(['male', 'female'], "Invalid gender").optional(),
  DOB: Yup.date().optional(),
});

const changePasswordSchema = Yup.object().shape({
  oldPassword: Yup.string().required("Current password is required"),
  newPassword: Yup.string().min(8, "New password must be at least 8 characters").required("New password is required"),
  confirmNewPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required("Confirm new password is required"),
});

export default function ProfilePage() {
  const { t } = useTranslation();
  const { data: profile, isLoading } = useProfile();
  const { mutate: updateProfile, isPending: isUpdatingProfile } = useUpdateProfile();
  const { mutate: changePassword, isPending: isChangingPassword } = useChangePassword();

  const profileForm = useFormik({
    enableReinitialize: true,
    initialValues: {
      fname: profile?.fname || "",
      lname: profile?.lname || "",
      phone: profile?.phone || "",
      gender: profile?.gender || "",
      DOB: profile?.DOB ? new Date(profile.DOB).toISOString().split('T')[0] : "",
    },
    validationSchema: updateProfileSchema,
    onSubmit: (values) => {
      // Remove empty values before sending
      const cleanValues = Object.fromEntries(
        Object.entries(values).filter(([_, v]) => v !== "")
      );
      updateProfile(cleanValues);
    },
  });

  const passwordForm = useFormik({
    initialValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema: changePasswordSchema,
    onSubmit: (values, { resetForm }) => {
      changePassword({
        currentPassword: values.oldPassword,
        newPassword: values.newPassword
      }, {
        onSuccess: () => resetForm(),
      });
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-[400px] bg-secondary/50 rounded-2xl w-full" />
        <div className="h-[300px] bg-secondary/50 rounded-2xl w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      
      {/* General Information Section */}
      <Card className="border-border/50 shadow-sm bg-background/50 backdrop-blur-sm rounded-2xl overflow-hidden">
        <CardHeader className="bg-secondary/10 border-b border-border/50 pb-6 mb-4">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <UserIcon className="w-6 h-6 text-primary" />
            {t('profile.generalInfo')}
          </CardTitle>
          <CardDescription>
            {t('profile.updateDetails')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={profileForm.handleSubmit} className="space-y-6 pt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div className="space-y-2">
                <Label htmlFor="fname">{t('profile.firstName')}</Label>
                <Input
                  id="fname"
                  name="fname"
                  value={profileForm.values.fname}
                  onChange={profileForm.handleChange}
                  onBlur={profileForm.handleBlur}
                  className={profileForm.touched.fname && profileForm.errors.fname ? "border-destructive" : ""}
                />
                {profileForm.touched.fname && profileForm.errors.fname && (
                  <p className="text-xs text-destructive">{String(profileForm.errors.fname)}</p>
                )}
              </div>
              
              {/* Last Name */}
              <div className="space-y-2">
                <Label htmlFor="lname">{t('profile.lastName')}</Label>
                <Input
                  id="lname"
                  name="lname"
                  value={profileForm.values.lname}
                  onChange={profileForm.handleChange}
                  onBlur={profileForm.handleBlur}
                  className={profileForm.touched.lname && profileForm.errors.lname ? "border-destructive" : ""}
                />
                {profileForm.touched.lname && profileForm.errors.lname && (
                  <p className="text-xs text-destructive">{String(profileForm.errors.lname)}</p>
                )}
              </div>

              {/* Email (Disabled) */}
              <div className="space-y-2">
                <Label htmlFor="email">{t('profile.emailAddress')} <span className="text-xs text-muted-foreground font-normal">{t('profile.cannotChange')}</span></Label>
                <Input
                  id="email"
                  value={profile?.email || ""}
                  disabled
                  className="bg-secondary/20 text-muted-foreground"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone">{t('profile.phoneNum')}</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={profileForm.values.phone}
                  onChange={profileForm.handleChange}
                  onBlur={profileForm.handleBlur}
                  placeholder="+1 (555) 000-0000"
                  className={profileForm.touched.phone && profileForm.errors.phone ? "border-destructive" : ""}
                />
                {profileForm.touched.phone && profileForm.errors.phone && (
                  <p className="text-xs text-destructive">{String(profileForm.errors.phone)}</p>
                )}
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <Label htmlFor="DOB">{t('profile.dob')}</Label>
                <Input
                  id="DOB"
                  name="DOB"
                  type="date"
                  value={profileForm.values.DOB}
                  onChange={profileForm.handleChange}
                  onBlur={profileForm.handleBlur}
                  className={profileForm.touched.DOB && profileForm.errors.DOB ? "border-destructive" : ""}
                />
                {profileForm.touched.DOB && profileForm.errors.DOB && (
                  <p className="text-xs text-destructive">{String(profileForm.errors.DOB)}</p>
                )}
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label htmlFor="gender">{t('profile.gender')}</Label>
                <select
                  id="gender"
                  name="gender"
                  value={profileForm.values.gender}
                  onChange={profileForm.handleChange}
                  onBlur={profileForm.handleBlur}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                >
                  <option value="" disabled>{t('profile.selectGender')}</option>
                  <option value="male">{t('profile.male')}</option>
                  <option value="female">{t('profile.female')}</option>
                </select>
                {profileForm.touched.gender && profileForm.errors.gender && (
                  <p className="text-xs text-destructive">{String(profileForm.errors.gender)}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <Button 
                type="submit" 
                disabled={isUpdatingProfile || !profileForm.dirty}
                className="w-full sm:w-auto px-8 rounded-xl h-11"
              >
                {isUpdatingProfile ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {t('profile.saving')}</>
                ) : (
                   t('profile.saveChanges')
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Security Section */}
      <Card className="border-border/50 shadow-sm bg-background/50 backdrop-blur-sm rounded-2xl overflow-hidden border-t-4 border-t-primary/20">
        <CardHeader className="bg-secondary/10 border-b border-border/50 pb-6 mb-4">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <ShieldCheck className="w-6 h-6 text-primary" />
            {t('profile.securitySettings')}
          </CardTitle>
          <CardDescription>
            {t('profile.ensureSecure')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={passwordForm.handleSubmit} className="space-y-6 pt-2 max-w-xl">
            {/* Old Password */}
            <div className="space-y-2">
              <Label htmlFor="oldPassword">{t('profile.currentPassword')}</Label>
              <Input
                id="oldPassword"
                name="oldPassword"
                type="password"
                value={passwordForm.values.oldPassword}
                onChange={passwordForm.handleChange}
                onBlur={passwordForm.handleBlur}
                className={passwordForm.touched.oldPassword && passwordForm.errors.oldPassword ? "border-destructive" : ""}
              />
              {passwordForm.touched.oldPassword && passwordForm.errors.oldPassword && (
                <p className="text-xs text-destructive">{passwordForm.errors.oldPassword}</p>
              )}
            </div>
            
            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="newPassword">{t('profile.newPassword')}</Label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                value={passwordForm.values.newPassword}
                onChange={passwordForm.handleChange}
                onBlur={passwordForm.handleBlur}
                className={passwordForm.touched.newPassword && passwordForm.errors.newPassword ? "border-destructive" : ""}
              />
              {passwordForm.touched.newPassword && passwordForm.errors.newPassword && (
                <p className="text-xs text-destructive">{passwordForm.errors.newPassword}</p>
              )}
            </div>

            {/* Confirm New Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmNewPassword">{t('profile.confirmPassword')}</Label>
              <Input
                id="confirmNewPassword"
                name="confirmNewPassword"
                type="password"
                value={passwordForm.values.confirmNewPassword}
                onChange={passwordForm.handleChange}
                onBlur={passwordForm.handleBlur}
                className={passwordForm.touched.confirmNewPassword && passwordForm.errors.confirmNewPassword ? "border-destructive" : ""}
              />
              {passwordForm.touched.confirmNewPassword && passwordForm.errors.confirmNewPassword && (
                <p className="text-xs text-destructive">{passwordForm.errors.confirmNewPassword}</p>
              )}
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                type="submit" 
                variant="default" // Using default since we border-top the card already
                disabled={isChangingPassword || !passwordForm.dirty || !passwordForm.isValid}
                className="w-full sm:w-auto px-8 rounded-xl h-11"
              >
                {isChangingPassword ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {t('profile.updatingSecurity')}</>
                ) : (
                   t('profile.updatePassword')
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

    </div>
  );
}
