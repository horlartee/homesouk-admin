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
import { useRouter } from "next/navigation";

const Login = () => {
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [form] = Form.useForm();
  const router = useRouter();

  const onFinish = (values: any) => {
    const res = { ...values };
    submit(res);
  };

  const { isLoading, mutate: submit } = useMutation(
    async (data: any) => {
      try {
        const res = await axiosInstance.post(apiRoutes.login, data);
        return res.data;
      } catch (error) {
        throw error;
      }
    },
    {
      onSuccess: (data: any) => {
        notification.success({
          message: "Login was successful",
        });
        form.resetFields();
        const homesouk = {
          homesouk_token: data?.data?.token,
          homesouk_id: data?.data?.user?._id,
          homeosuk_type: data?.data?.user?.type,
        };
        const homesoukdata = JSON.stringify(homesouk);
        localStorage.setItem("homesouk_admin", homesoukdata);

        router.push("/");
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
            <h1>Admin User</h1>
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
              <Form.Item
                label={
                  <div className="auth-label-password">
                    <label className="auth-label">Password</label>
                    <span
                      onClick={() =>
                        setShowPassword({
                          ...showPassword,
                          password: !showPassword.password,
                        })
                      }
                      role="button"
                    >
                      {showPassword.password ? (
                        <span>
                          <EyeSlash cursor="pointer" width={20} /> Hide
                        </span>
                      ) : (
                        <span>
                          <Eye cursor="pointer" width={20} /> Show
                        </span>
                      )}
                    </span>
                  </div>
                }
                labelCol={{
                  span: 24,
                }}
                name="password"
                rules={[
                  {
                    required: true,
                    message: "Please enter your password",
                  },
                ]}
              >
                <TextInput
                  className="auth-input"
                  placeholder="Enter password"
                  type={showPassword.password ? "text" : "password"}
                />
              </Form.Item>
              <Form.Item name="agreement" valuePropName="checked">
                <Checkbox>
                  <span>Remember me</span>
                </Checkbox>
              </Form.Item>
              <div
                className="auth__forgot-password"
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  color: " #024959",
                  marginBottom: "1rem",
                  marginTop: "-2rem",
                }}
              >
                <Link href="/auth/forgot-password">Forgot password?</Link>
              </div>
              <Form.Item>
                <AppButton
                  label={isLoading ? "Please wait..." : "Log in"}
                  disabled={isLoading}
                />
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
