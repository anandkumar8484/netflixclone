import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Signup() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "", confirm: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string().min(6, "At least 6 characters").required("Required"),
      confirm: Yup.string().oneOf([Yup.ref("password")], "Passwords must match").required("Required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await createUserWithEmailAndPassword(getAuth(), values.email, values.password);
        toast.success("Account created");
        navigate("/", { replace: true });
      } catch (err) {
        toast.error(err.message || "Signup failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-[430px] lg:min-h-[600px] flex items-center justify-center p-4 transition-colors duration-300 bg-bg">
      <form onSubmit={formik.handleSubmit} className="w-full max-w-md p-6 rounded-lg transition-colors duration-300 shadow-lg bg-card">
        <h2 className="text-2xl font-bold mb-4 text-text">Sign Up</h2>

        <input name="email" placeholder="Email" className="auth-input mb-3" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.touched.email && formik.errors.email && <div className="text-sm text-red-400 mb-2">{formik.errors.email}</div>}

        <input name="password" type="password" placeholder="Password" className="auth-input mb-3" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.touched.password && formik.errors.password && <div className="text-sm text-red-400 mb-2">{formik.errors.password}</div>}

        <input name="confirm" type="password" placeholder="Confirm password" className="auth-input mb-3" value={formik.values.confirm} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.touched.confirm && formik.errors.confirm && <div className="text-sm text-red-400 mb-2">{formik.errors.confirm}</div>}

        <button type="submit" disabled={formik.isSubmitting} className="auth-btn mb-3">Create account</button>

  <div className="text-text text-sm">Already have an account? <Link to="/login" className="text-white hover:opacity-80 transition-opacity">Login</Link></div>
      </form>
    </div>
  );
}
