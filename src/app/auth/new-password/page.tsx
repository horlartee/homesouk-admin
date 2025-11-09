"use client";
import { useState } from "react";
import AuthLayout from "@/layouts/AuthLayout";
import Link from "next/link";
import TextInput from "@/components/inputs/TextInput";
import { Form, Checkbox } from "antd";
import AppButton from "@/components/buttons/AppButton";
import { Eye, EyeSlash } from "iconsax-react";
import apiRoutes from "@/utils/apiRoutes";
import axiosInstance from "@/service/api.service";
import { useMutation } from "@tanstack/react-query";

const NewPassword = () => {
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [form] = Form.useForm();
  const onFinish = (values: any) => {
    console.log(values);
  };

  return (
    <AuthLayout>
      <div className="Auth__container">
        <div className="Auth__container-form">
          <div className="Auth__container-form-header">
            <h1>Reset Password</h1>
            <p>
              Every piece of Treasure you buy is a new canvas where yoo can
              paint a new picture of your Life!
            </p>
          </div>
          <div className="Auth__container-form-body mt-4">
            <Form form={form} onFinish={onFinish} requiredMark={false}>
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
                  {
                    pattern:
                      /(?=[A-Za-z0-9@#$%^&+!=]+$)^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&+!=])(?=.{8,}).*$/g,
                    message:
                      "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
                  },
                ]}
              >
                <TextInput
                  className="auth-input"
                  placeholder="Enter password"
                  type={showPassword.password ? "text" : "password"}
                />
              </Form.Item>
              <Form.Item
                label={
                  <div className="auth-label-password">
                    <label className="auth-label">Confirm Password</label>
                    <span
                      onClick={() =>
                        setShowPassword({
                          ...showPassword,
                          confirmPassword: !showPassword.confirmPassword,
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
                name="confirmPassword"
                rules={[
                  {
                    required: true,
                    message: "Please confirm your password",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          "The two passwords that you entered do not match!"
                        )
                      );
                    },
                  }),
                ]}
              >
                <TextInput
                  className="auth-input"
                  placeholder="Confirm password"
                  type={showPassword.confirmPassword ? "text" : "password"}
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

export default NewPassword;
