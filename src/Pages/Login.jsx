import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { signInWithEmailAndPassword, getAuth } from "firebase/auth";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state && location.state.from && location.state.from.pathname) || "/";

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string().min(6, "At least 6 characters").required("Required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await signInWithEmailAndPassword(getAuth(), values.email, values.password);
        toast.success("Logged in");
        navigate(from, { replace: true });
      } catch (err) {
        toast.error(err.message || "Login failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-[430px] lg:min-h-[600px] flex items-center justify-center p-4 transition-colors duration-300 bg-bg">
      <form onSubmit={formik.handleSubmit} className="w-full max-w-md p-6 rounded-lg transition-colors duration-300 shadow-lg bg-card">
        <h2 className="text-2xl font-bold mb-4 text-text">Login</h2>

        <input name="email" type="email" placeholder="Email"
          className="auth-input mb-3"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && <div className="text-sm text-red-400 mb-2">{formik.errors.email}</div>}

        <input name="password" type="password" placeholder="Password"
          className="auth-input mb-3"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && <div className="text-sm text-red-400 mb-2">{formik.errors.password}</div>}

        <button type="submit" disabled={formik.isSubmitting} className="auth-btn mb-3">Login</button>

  <div className="text-text text-sm">No account? <Link to="/signup" className="text-white hover:opacity-80 transition-opacity">Sign up</Link></div>
      </form>
    </div>
  );
}
