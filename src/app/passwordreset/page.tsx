"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import { Form } from "antd";
import PasswordInput from "@/components/inputs/PasswordInput";
import AppButton from "@/components/buttons/AppButton";

const ChangePassword = () => {
  const [form] = Form.useForm();
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };
  return (
    <DashboardLayout>
      <div className="App__profile">
        <div className="App__profile-form mt-[1rem]">
          <div className="App__profile-header">
            <h1 className="mb-6">Reset Password</h1>
          </div>
          <Form requiredMark={false} onFinish={onFinish} form={form}>
            <Form.Item
              name="currentPassword"
              label={<label>Current Password</label>}
              labelCol={{ span: 24 }}
              rules={[
                {
                  required: true,
                  message: "Please input your current password",
                },
              ]}
            >
              <PasswordInput />
            </Form.Item>
            <Form.Item
              name="newPassword"
              label={<label>New Password</label>}
              labelCol={{ span: 24 }}
              rules={[
                {
                  required: true,
                  message: "Please input your new password",
                },
                {
                  min: 8,
                  message: "Password must be at least 8 characters",
                },
              ]}
            >
              <PasswordInput />
            </Form.Item>
            <Form.Item
              name="confirmPassword"
              label={<label>Confirm Password</label>}
              labelCol={{ span: 24 }}
              rules={[
                {
                  required: true,
                  message: "Please confirm your new password",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("newPassword") === value) {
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
              <PasswordInput />
            </Form.Item>
            <Form.Item>
              <AppButton label="Change Password" type="submit" />
            </Form.Item>
          </Form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ChangePassword;
