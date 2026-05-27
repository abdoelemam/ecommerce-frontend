import * as Yup from 'yup';

// Register form validation schema
// لازم يطابق الـ backend validation (user.validation.ts)
export const registerSchema = Yup.object({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters'),

  email: Yup.string()
    .required('Email is required')
    .email('Please enter a valid email'),

  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'), // الـ Backend بيطلب 8 مش 6!

  cpassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords do not match'), // لازم يطابق password

  phone: Yup.string()
    .required('Phone number is required')
    .min(10, 'Phone must be at least 10 digits'),

  gender: Yup.string()
    .required('Gender is required')
    .oneOf(['male', 'female'], 'Please select a valid gender'),
});

// Login form validation schema
export const loginSchema = Yup.object({
  email: Yup.string()
    .required('Email is required')
    .email('Please enter a valid email'),

  password: Yup.string()
    .required('Password is required'),
});


