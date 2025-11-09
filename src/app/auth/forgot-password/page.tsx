/* eslint-disable react/no-unescaped-entities */
"use client";
import { useState } from "react";
import AuthLayout from "@/layouts/AuthLayout";
import Link from "next/link";
import TextInput from "@/components/inputs/TextInput";
import { Form, Checkbox, notification } from "antd";
import AppButton from "@/components/buttons/AppButton";
import { Eye, EyeSlash } from "iconsax-react";
import apiRoutes from "@/utils/apiRoutes";
import axiosInstance from "@/service/api.service";
import { useMutation } from "@tanstack/react-query";

const ForgotPassword = () => {
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [form] = Form.useForm();
  const onFinish = (values: any) => {
    submit(values);
  };

  const { isLoading, mutate: submit } = useMutation(
    async (data: any) => {
      try {
        const res = await axiosInstance.post(apiRoutes.forgotpassword, data);
        return res.data;
      } catch (error) {
        throw error;
      }
    },
    {
      onSuccess: (data: any) => {
        notification.success({
          message: "Password Reset Email Sent!",
        });
        form.resetFields();
      },
      onError: (error: any) => {
        notification.error({
          message: error?.response?.data?.error,
        });
      },
    }
  );

  return (
    <AuthLayout>
      <div className="Auth__container">
        <div className="Auth__container-form">
          <div className="Auth__container-form-header">
            <h1>Forgot Password?</h1>
            <p>
              Enter the email associated with your account and we'll send you a
              link to reset your password.
            </p>
          </div>
          <div className="Auth__container-form-body mt-4">
            <Form form={form} onFinish={onFinish} requiredMark={false}>
              <Form.Item
                label={<label className="auth-label">Email address</label>}
                labelCol={{
                  span: 24,
                }}
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Please enter your email address",
                  },
                  {
                    type: "email",
                    message: "Invalid email address",
                  },
                ]}
              >
                <TextInput
                  className="auth-input"
                  placeholder="Enter email address"
                />
              </Form.Item>
              <Form.Item>
                <AppButton label="Reset Password" />
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
