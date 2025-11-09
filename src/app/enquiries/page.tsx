"use client";
import { useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import EnquiryCard from "@/components/card/Enquirycard";
import { enquiriesList } from "./data";
import { Form, Input } from "antd";
import AppModal from "@/components/modal/Appmodal";
import AppButton from "@/components/buttons/AppButton";

const Enquiries = () => {
  const [modal, setModal] = useState<boolean>(false);
  const [form] = Form.useForm();
  const { TextArea } = Input;

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    console.log(e);
  };

  return (
    <DashboardLayout>
      <div className="App__enquiries-container">
        <h2 className="mb-4">Support Tickets</h2>
        <div className="App__enquiries-container-top">
          <EnquiryCard
            title="Total Tickets"
            count={120}
            strokeColor="#2E1DED"
            cardBg="#E9F0FE"
          />
          <EnquiryCard
            title="New Ticket"
            count={4}
            strokeColor="#EA5444"
            cardBg="#FDEEEC"
          />
          <EnquiryCard
            title="Solved Tickets"
            count={100}
            strokeColor="#408559"
            cardBg="#F0F8EE"
          />
          <EnquiryCard
            title="Ongoing Tickets"
            count={120}
            strokeColor="#2E1DED"
            cardBg="#E9F0FE"
          />
          <EnquiryCard
            title="Opened Tickets"
            count={120}
            strokeColor="#2E1DED"
            cardBg="#E9F0FE"
          />
          <EnquiryCard
            title="Closed Ticket"
            count={4}
            strokeColor="#EA5444"
            cardBg="#FDEEEC"
          />
        </div>
        <div className="mt-4 App__allenquires--cards">
          <h3>All Tickets</h3>
          <div className="App__enquiries--items mt-4">
            {enquiriesList?.map((enq, idx) => (
              <div className="enquiries__item-container" key={idx}>
                <div className="enquiries__item--header">
                  <div className="enquiries__item--header-items">
                    <div className="enquiries__image">
                      <h6>{enq.sender?.charAt(0)}</h6>
                    </div>
                    <div className="enquiries__details">
                      <button onClick={() => setModal(true)}>Reply</button>
                      <h2>{enq.title}</h2>
                      <p>{enq.sender}</p>
                    </div>
                  </div>
                  <div className="enquiries__item--header-items">
                    <span>{enq.time}</span>
                  </div>
                </div>
                <div className="enquiries__item--body-content">
                  <p>{enq.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AppModal visible={modal} onCanel={() => setModal(false)} closable={true}>
        <div className="enquiries__modal">
          <Form
            form={form}
            onFinish={(values) => console.log(values)}
            requiredMark={false}
          >
            <Form.Item
              label={<label>Reply</label>}
              labelCol={{ span: "24" }}
              name="response"
              rules={[
                {
                  required: true,
                  message: "Please enter a response",
                },
              ]}
            >
              <TextArea allowClear onChange={onChange} />
            </Form.Item>
            <Form.Item>
              <div className="enquiries__btn-container">
                <AppButton
                  label="Send Message"
                  className="enquiries__modal-btn"
                />
              </div>
            </Form.Item>
          </Form>
        </div>
      </AppModal>
    </DashboardLayout>
  );
};

export default Enquiries;
