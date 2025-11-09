/* eslint-disable react/no-unescaped-entities */
"use client";
import { useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import type { TableProps } from "antd";
import { Space, Table, Form } from "antd";
import Link from "next/link";
import { Trash } from "iconsax-react";
import TextInput from "@/components/inputs/TextInput";
import SelectInput from "@/components/inputs/SelectInput";
import AppModal from "@/components/modal/Appmodal";
import AppButton from "@/components/buttons/AppButton";
import MiniModal from "@/components/modal/Minimodal";

interface DataType {
  key: string;
  name: string;
  emailAddress: string;
  phoneNumber: string;
  userType: string;
  action?: any;
}

const Users = () => {
  const [usermodal, setUserModal] = useState<boolean>(false);
  const [confirm, setConfirm] = useState<boolean>(false);

  const columns: TableProps<DataType>["columns"] = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text) => <a>{text}</a>,
    },
    {
      title: "Email Address",
      dataIndex: "emailAddress",
      key: "emailAddress",
    },
    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "User Type",
      dataIndex: "userType",
      key: "userType",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle" style={{ display: "flex", alignItems: "center" }}>
          <Link href={`/user/${record.key}`}>Detail</Link>
          <button onClick={() => setConfirm(true)}>
            <Trash color="red" cursor="pointer" size={20} />
          </button>
        </Space>
      ),
    },
  ];

  const data: DataType[] = [
    {
      key: "1",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "2",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "3",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "4",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "5",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "6",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "7",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "8",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "9",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
    {
      key: "10",
      name: "John Brown",
      emailAddress: "user@example.com",
      phoneNumber: "08145075442",
      userType: "Buyer",
    },
  ];
  return (
    <DashboardLayout>
      <div className="App__admin-users">
        <div className="App__admin-users-header">
          <h1>User's Account</h1>
          <button onClick={() => setUserModal(true)}>Create Account</button>
        </div>
        <div className="App__admin-users-body mt-[1em]">
          <Table columns={columns} dataSource={data} />
        </div>
      </div>
      <AppModal
        visible={usermodal}
        onCanel={() => setUserModal(false)}
        closable={true}
      >
        <Form requiredMark={false}>
          <div className="adduser__container">
            <div className="add-usermodal-header">
              <h2>Create Account</h2>
            </div>
            <div className="add-usermodal-body mt-[1.5rem]">
              <Form.Item
                name="name"
                label={<label>Name</label>}
                labelCol={{ span: "24" }}
                rules={[
                  {
                    required: true,
                    message: "Name is required!",
                  },
                ]}
              >
                <TextInput />
              </Form.Item>
              <Form.Item
                name="email"
                label={<label>Email Address</label>}
                labelCol={{ span: "24" }}
                rules={[
                  {
                    required: true,
                    message: "Email Address is required!",
                  },
                  {
                    type: "email",
                    message: "Please enter a valid email",
                  },
                ]}
              >
                <TextInput />
              </Form.Item>
              <Form.Item
                name="phoneNumber"
                label={<label>Phone Number</label>}
                labelCol={{ span: "24" }}
                rules={[
                  {
                    required: true,
                    message: "Phone Number is required!",
                  },
                  {
                    pattern: /^(\+234|0)[\d]{10}$/,
                    message: "Invalid phone number",
                  },
                ]}
              >
                <TextInput />
              </Form.Item>
              <Form.Item
                name="userType"
                label={<label>User Type</label>}
                labelCol={{ span: "24" }}
                rules={[
                  {
                    required: true,
                    message: "User Type is required!",
                  },
                ]}
              >
                <SelectInput
                  options={[
                    {
                      value: "buyer",
                      label: "Buyer",
                    },
                    {
                      value: "agent",
                      label: "Agent",
                    },
                  ]}
                />
              </Form.Item>
              <Form.Item>
                <AppButton label="Create User" />
              </Form.Item>
            </div>
          </div>
        </Form>
      </AppModal>
      <MiniModal
        visible={confirm}
        onCanel={() => setConfirm(false)}
        closable={true}
      >
        <div className="App__logoutmodal">
          <h1>Are you sure you want to delete user?</h1>
          <div className="logoutbuttons">
            <button>Yes</button>
            <button onClick={() => setConfirm(false)}>No</button>
          </div>
        </div>
      </MiniModal>
    </DashboardLayout>
  );
};

export default Users;
