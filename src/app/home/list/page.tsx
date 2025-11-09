/* eslint-disable react/no-unescaped-entities */
"use client";
import { useState, useRef, ChangeEvent } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import TextInput from "@/components/inputs/TextInput";
import { Form } from "antd";
import AppButton from "@/components/buttons/AppButton";
import SelectInput from "@/components/inputs/SelectInput";
import { Dropzone } from "@dropzone-ui/react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { EarmarkImage } from "../../../../public";
import { Trash } from "iconsax-react";

const AddListing = () => {
  const [activeBtn, setActiveBtn] = useState<string>("details");
  const [files, setFiles] = useState<any[]>([]);
  const [file, setFile] = useState<any>(null);
  const [docsArray, setDocsArray] = useState<any[]>([]);

  const [codoc, setCodoc] = useState<any>(null);
  const [buildingplan, setBuildingplan] = useState<any>(null);

  const [form] = Form.useForm();
  const formRef = useRef(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const codocinputRef = useRef<HTMLInputElement>(null);
  const buildplanRef = useRef<HTMLInputElement>(null);

  const updateFiles = (incommingFiles: any) => {
    setFiles(incommingFiles);
    convertToBase64(incommingFiles[0]?.file);
  };

  //convert files to base64 and set to File state
  const convertToBase64 = (file: any) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setFile(reader.result);
    };
    reader.onerror = (error) => {
      console.log("Error: ", error);
    };
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement> | any) => {
    const newDocs = [...docsArray];
    newDocs.push(e.target.files[0]);
    setDocsArray(newDocs);
  };

  const handleFileUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCOdocClick = () => {
    codocinputRef.current?.click();
  };

  const handleBuildingplanClick = () => {
    buildplanRef.current?.click();
  };

  const handleCodocUpload = (e: ChangeEvent<HTMLInputElement> | any) => {
    setCodoc(e.target.files[0]);
  };

  const handleBuildPlanUpload = (e: ChangeEvent<HTMLInputElement> | any) => {
    setBuildingplan(e.target.files[0]);
  };

  return (
    <DashboardLayout>
      <div className="App__add-listing">
        <div className="App__add-listing-menu">
          <button
            onClick={() => window.history.back()}
            className="App__btn-back"
          >
            Back
          </button>
        </div>
        <div className="App__add-listing-header">
          <h2>List Home</h2>
          <p>Enter your home informations</p>
        </div>
        <div className="App__add-listing-body">
          <div className="App__add-listing-menu">
            <button className={activeBtn === "details" ? "active" : ""}>
              Details
            </button>
            <button className={activeBtn === "media" ? "active" : ""}>
              Media
            </button>
            <button className={activeBtn === "docs" ? "active" : ""}>
              Documents
            </button>
          </div>
          <div className="App__add-listing-form mt-8">
            {activeBtn === "details" && (
              <Form form={form} ref={formRef} requiredMark={false}>
                <div className="listing__form">
                  <Form.Item
                    label={<label>Home Title</label>}
                    labelCol={{ span: 24 }}
                    name="homeTitle"
                    rules={[
                      { required: true, message: "Home Title is required" },
                    ]}
                  >
                    <TextInput placeholder="E.g Luxury  3bedroom flats" />
                  </Form.Item>
                  <Form.Item
                    label={<label>Home Type</label>}
                    labelCol={{ span: 24 }}
                    name="homeType"
                    rules={[
                      { required: true, message: "Home Type is required" },
                    ]}
                  >
                    <SelectInput
                      placeholder="Select..."
                      options={[
                        {
                          label: "Apartment",
                          value: "apartment",
                        },
                        {
                          label: "Duplex",
                          value: "duplex",
                        },
                        {
                          label: "Bungalow",
                          value: "bungalow",
                        },
                        {
                          label: "Mansion",
                          value: "mansion",
                        },
                        {
                          label: "Penthouse",
                          value: "penthouse",
                        },
                        {
                          label: "Terrace",
                          value: "terrace",
                        },
                        {
                          label: "Townhouse",
                          value: "townhouse",
                        },
                        {
                          label: "Villa",
                          value: "villa",
                        },
                        {
                          label: "Warehouse",
                          value: "warehouse",
                        },
                        {
                          label: "Land",
                          value: "land",
                        },
                        {
                          label: "Office Space",
                          value: "office space",
                        },
                        {
                          label: "Shop",
                          value: "shop",
                        },
                        {
                          label: "Showroom",
                          value: "showroom",
                        },
                        {
                          label: "Hall",
                          value: "hall",
                        },
                        {
                          label: "Event Center",
                          value: "event center",
                        },
                        {
                          label: "Hotel",
                          value: "hotel",
                        },
                        {
                          label: "Guest House",
                          value: "guest house",
                        },
                        {
                          label: "Hostel",
                          value: "hostel",
                        },
                        {
                          label: "School",
                          value: "school",
                        },
                        {
                          label: "Church",
                          value: "church",
                        },
                        {
                          label: "Mosque",
                          value: "mosque",
                        },
                        {
                          label: "Factory",
                          value: "factory",
                        },
                        {
                          label: "Farm",
                          value: "farm",
                        },
                        {
                          label: "Other",
                          value: "other",
                        },
                      ]}
                    />
                  </Form.Item>
                  <Form.Item
                    label={
                      <label>
                        Category <span>(Rent,Sale,Lease)</span>
                      </label>
                    }
                    labelCol={{ span: 24 }}
                    name="category"
                    rules={[
                      { required: true, message: "Category is required" },
                    ]}
                  >
                    <SelectInput
                      options={[
                        {
                          label: "Sale",
                          value: "sale",
                        },
                        {
                          label: "Rent",
                          value: "rent",
                        },
                        {
                          label: "Lease",
                          value: "lease",
                        },
                      ]}
                      placeholder="Select..."
                    />
                  </Form.Item>
                  <Form.Item
                    label={<label>Home Features</label>}
                    labelCol={{ span: 24 }}
                    name="features"
                    rules={[
                      { required: true, message: "Home Features is required" },
                    ]}
                  >
                    <SelectInput
                      mode="multiple"
                      options={[
                        {
                          label: "Swimming Pool",
                          value: "swimmingpool",
                        },
                        {
                          label: "Hot tub",
                          value: "hottub",
                        },
                        {
                          label: "Home gym",
                          value: "homegym",
                        },
                        {
                          label: "Wine cellar",
                          value: "winecellar",
                        },
                        {
                          label: "Den",
                          value: "den",
                        },
                        {
                          label: "Smart home automation",
                          value: "smarthome",
                        },
                        {
                          label: "Patio",
                          value: "patio",
                        },
                        {
                          label: "Generator",
                          value: "generator",
                        },
                      ]}
                      placeholder="Select..."
                    />
                  </Form.Item>
                  <Form.Item
                    label={<label>Location</label>}
                    labelCol={{ span: 24 }}
                    name="location"
                    rules={[
                      { required: true, message: "Location is required" },
                    ]}
                  >
                    <TextInput placeholder="E.g Luxury  3bedroom flats" />
                  </Form.Item>
                  <Form.Item
                    label={<label>Street</label>}
                    labelCol={{ span: 24 }}
                    name="street"
                    rules={[{ required: true, message: "Street is required" }]}
                  >
                    <TextInput placeholder="E.g 24,Adebimpe, ori okuta estate" />
                  </Form.Item>
                  <Form.Item
                    label={<label>Bedrooms</label>}
                    labelCol={{ span: 24 }}
                    name="bedrooms"
                    rules={[
                      { required: true, message: "Bedrooms is required" },
                    ]}
                  >
                    <SelectInput
                      options={[
                        {
                          label: "1",
                          value: "1",
                        },
                        {
                          label: "2",
                          value: "2",
                        },
                        {
                          label: "3",
                          value: "3",
                        },
                        {
                          label: "4",
                          value: "4",
                        },
                        {
                          label: "5",
                          value: "5",
                        },
                        {
                          label: "6",
                          value: "6",
                        },
                        {
                          label: "7",
                          value: "7",
                        },
                        {
                          label: "8",
                          value: "8",
                        },
                      ]}
                      placeholder="Select..."
                    />
                  </Form.Item>
                  <Form.Item
                    label={<label>Bathrooms</label>}
                    labelCol={{ span: 24 }}
                    name="bathrooms"
                    rules={[
                      { required: true, message: "Bathroom is required" },
                    ]}
                  >
                    <SelectInput
                      options={[
                        {
                          label: "1",
                          value: "1",
                        },
                        {
                          label: "2",
                          value: "2",
                        },
                        {
                          label: "3",
                          value: "3",
                        },
                        {
                          label: "4",
                          value: "4",
                        },
                        {
                          label: "5",
                          value: "5",
                        },
                        {
                          label: "6",
                          value: "6",
                        },
                        {
                          label: "7",
                          value: "7",
                        },
                        {
                          label: "8",
                          value: "8",
                        },
                      ]}
                      placeholder="Select..."
                    />
                  </Form.Item>
                  <Form.Item
                    label={<label>Parking Area</label>}
                    labelCol={{ span: 24 }}
                    name="parkingArea"
                    rules={[
                      { required: true, message: "Parking Area is required" },
                    ]}
                  >
                    <TextInput placeholder="E.g 4 vehicles space" />
                  </Form.Item>
                  <Form.Item
                    label={<label>Total Area</label>}
                    labelCol={{ span: 24 }}
                    name="totalArea"
                    rules={[
                      { required: true, message: "Total Area is required" },
                    ]}
                  >
                    <SelectInput
                      mode="multiple"
                      options={[
                        {
                          label: "1",
                          value: "1",
                        },
                        {
                          label: "2",
                          value: "2",
                        },
                        {
                          label: "3",
                          value: "3",
                        },
                        {
                          label: "4",
                          value: "4",
                        },
                        {
                          label: "5",
                          value: "5",
                        },
                        {
                          label: "6",
                          value: "6",
                        },
                        {
                          label: "7",
                          value: "7",
                        },
                        {
                          label: "8",
                          value: "8",
                        },
                      ]}
                      placeholder="Select..."
                    />
                  </Form.Item>
                  <Form.Item
                    label={<label>Price</label>}
                    labelCol={{ span: 24 }}
                    name="price"
                    rules={[{ required: true, message: "Price is required" }]}
                  >
                    <TextInput placeholder="E.g 200,000" />
                  </Form.Item>
                  <Form.Item
                    label={<label>Description</label>}
                    labelCol={{ span: 24 }}
                    name="description"
                    rules={[
                      { required: true, message: "Description is required" },
                    ]}
                  >
                    <TextInput placeholder="Write a Description" />
                  </Form.Item>
                </div>
                <div className="list-btn mt-6">
                  <AppButton label="Next" className="list-next-btn" />
                </div>
              </Form>
            )}
            {activeBtn === "media" && (
              <div className="App__add-listing-media">
                <h2>Add Pictures</h2>
                <div className="App__add-media mt-6">
                  <div className="App__add-media-dropzone">
                    <Dropzone
                      onChange={updateFiles}
                      value={files}
                      maxFiles={3}
                      accept="image/*"
                      className="App__dropzone"
                    ></Dropzone>
                    <div className="App__add-media-actions">
                      <Icon icon="iwwa:upload" width={48} color="#7F7F7F" />
                      <h3>Select a file or drag and drop here</h3>
                      <p>JPG, PNG or PDF, file size no more than 10MB</p>
                      <button>Select File</button>
                    </div>
                  </div>
                </div>
                {files.length > 0 && (
                  <div className="App__media-files mt-6">
                    <h2>Files Added</h2>
                    <div className="App__media-uploads mt-4">
                      {files.map((file, index) => (
                        <div key={index} className="App__media-uploads--file">
                          <Image
                            src={EarmarkImage}
                            alt="preview"
                            width={30}
                            height={30}
                          />
                          <p>
                            {file?.file?.name}{" "}
                            <Trash
                              size={20}
                              color="red"
                              className="ml-2"
                              onClick={() => {
                                const newFiles = [...files];
                                newFiles.splice(index, 1);
                                setFiles(newFiles);
                              }}
                              cursor="pointer"
                            />
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="list-btn mt-6">
                      <AppButton label="Next" className="list-next-btn" />
                    </div>
                  </div>
                )}
              </div>
            )}
            {activeBtn === "docs" && (
              <div className="docs__container">
                {/* CO or Governor's Consent */}
                {codoc ? (
                  <>
                    <div
                      className="mt-6 App__uploaded-items"
                      style={{ display: "grid", gap: "1rem" }}
                    >
                      <div className="App__uploaded-items--item flex items-center gap-2">
                        <Image
                          src={EarmarkImage}
                          alt="preview"
                          width={30}
                          height={30}
                        />
                        <p
                          style={{
                            fontSize: "14px",
                            color: "rgba(0, 0, 0, 0.4)",
                            display: "flex",
                          }}
                        >
                          {codoc?.name}
                          <Trash
                            size={20}
                            color="red"
                            className="ml-2"
                            onClick={() => setCodoc(null)}
                            cursor="pointer"
                          />
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="co__governor">
                    <div className="App__add-listing-docs">
                      <div className="App__add-docs">
                        <input
                          type="file"
                          ref={codocinputRef}
                          style={{ display: "none" }}
                          onChange={handleCodocUpload}
                        />
                        <p>CO / Governor's Consent</p>
                      </div>
                      <div className="App__upload-btn">
                        <button
                          className="App__add-docs-button"
                          onClick={handleCOdocClick}
                        >
                          <Icon icon="fa6-solid:download" />
                          Upload Document
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Building Plan */}
                {buildingplan ? (
                  <>
                    <div
                      className="mt-6 App__uploaded-items"
                      style={{ display: "grid", gap: "1rem" }}
                    >
                      <div className="App__uploaded-items--item flex items-center gap-2">
                        <Image
                          src={EarmarkImage}
                          alt="preview"
                          width={30}
                          height={30}
                        />
                        <p
                          style={{
                            fontSize: "14px",
                            color: "rgba(0, 0, 0, 0.4)",
                            display: "flex",
                          }}
                        >
                          {buildingplan?.name}
                          <Trash
                            size={20}
                            color="red"
                            className="ml-2"
                            onClick={() => setBuildingplan(null)}
                            cursor="pointer"
                          />
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="co__governor">
                    <div className="App__add-listing-docs">
                      <div className="App__add-docs">
                        <input
                          type="file"
                          ref={buildplanRef}
                          style={{ display: "none" }}
                          onChange={handleBuildPlanUpload}
                        />
                        <p>Building Plan</p>
                      </div>
                      <div className="App__upload-btn">
                        <button
                          className="App__add-docs-button"
                          onClick={handleBuildingplanClick}
                        >
                          <Icon icon="fa6-solid:download" />
                          Upload Document
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <div className="App__add-listing-docs">
                  <div className="App__add-docs">
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                      onChange={handleFileUpload}
                    />
                    <p>Upload Document</p>
                  </div>
                  <div className="App__upload-btn">
                    <button
                      className="App__add-docs-button"
                      onClick={handleFileUploadClick}
                    >
                      <Icon icon="fa6-solid:download" />
                      Upload Document
                    </button>
                  </div>
                </div>
                {docsArray.length > 0 && (
                  <>
                    <div
                      className="mt-6 App__uploaded-items"
                      style={{ display: "grid", gap: "1rem" }}
                    >
                      {docsArray.map((doc, index) => (
                        <div
                          key={index}
                          className="App__uploaded-items--item flex items-center gap-2"
                        >
                          <Image
                            src={EarmarkImage}
                            alt="preview"
                            width={30}
                            height={30}
                          />
                          <p
                            style={{
                              fontSize: "14px",
                              color: "rgba(0, 0, 0, 0.4)",
                              display: "flex",
                            }}
                          >
                            {doc?.name}
                            <Trash
                              size={20}
                              color="red"
                              className="ml-2"
                              onClick={() => {
                                const newDocs = [...docsArray];
                                newDocs.splice(index, 1);
                                setDocsArray(newDocs);
                              }}
                              cursor="pointer"
                            />
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="list-btn mt-6">
                      <AppButton label="Next" className="list-next-btn" />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddListing;
