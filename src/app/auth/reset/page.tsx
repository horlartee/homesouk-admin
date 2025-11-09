/* eslint-disable react/no-unescaped-entities */
import AppButton from "@/components/buttons/AppButton";
import Loader from "@/components/loader/Loader";
import AuthLayout from "@/layouts/AuthLayout";

const EmailVerification = () => {
  return (
    <AuthLayout>
      <div className="Auth__container">
        <div className="Auth__container-form">
          <div
            className="Auth__container-form-header"
            style={{ display: "grid", gap: "1em" }}
          >
            <h1>Password Reset Email Sent!</h1>
            <p>
              We've sent you an email with instructions on how to reset your
              password. Please follow the instructions in the email to reset
              your password.
            </p>
            <AppButton label="Resend Link" />
            <span style={{ color: "#ffff", fontSize: "14px" }}>
              Need help? Contact support{" "}
              <span style={{ color: "#024959" }}>@home@gmail.com</span>
            </span>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default EmailVerification;
