"use client";
import Image from "next/image";
import { useState } from "react";

export default function Dashboard() {
  const [activeStep, setActiveStep] = useState("institute-profile");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Edit modes for each form
  const [editModes, setEditModes] = useState({
    "institute-profile": false,
    "fee-structure": false,
    "upload-leads": false,
    "program": false
  });
  
  // Form data state
  const [formData, setFormData] = useState({
    "institute-profile": {
      instituteName: "",
      address: "",
      contactNumbers: "",
      email: "",
      website: "",
      workingHours: "",
      registrationAuthority: "",
      certificateIssuedBy: "",
      refundPolicy: ""
    },
    "fee-structure": {
      programName: "",
      totalFee: "",
      registrationFee: "",
      monthlyFee: "",
      installmentOptions: "",
      booksMaterials: "",
      examFee: "",
      discountPolicy: ""
    },
    "upload-leads": {
      leadSource: "Website",
      campaign: ""
    },
    "program": {
      programTitle: "",
      duration: "",
      modeOfStudy: "Online",
      batchSize: "",
      prerequisites: "",
      schedule: "",
      programDescription: ""
    }
  });

  const steps = [
    { id: "institute-profile", label: "Institute Profile", color: "blue" },
    { id: "fee-structure", label: "Fee Structure", color: "gray" },
    { id: "upload-leads", label: "Upload Leads", color: "gray" },
    { id: "program", label: "Program", color: "gray" },
    { id: "student-management", label: "Student Management", color: "gray" },
    { id: "reports", label: "Reports", color: "gray" }
  ];

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", step: "reports" },
    { id: "institute-profile", label: "Institute Profile", step: "institute-profile" },
    { id: "program", label: "Program", step: "program" },
    { id: "profile", label: "Profile", step: "institute-profile" },
    { id: "leads", label: "Leads", step: "student-management" },
    { id: "upgrade", label: "Upgrade", step: "reports" }
  ];

  const handleStepClick = (stepId) => {
    setActiveStep(stepId);
  };

  const handleSidebarClick = (step) => {
    // Functionality disabled - sidebar items don't do anything when clicked
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const handleEdit = (formType) => {
    setEditModes(prev => ({
      ...prev,
      [formType]: true
    }));
  };
  
  const handleSave = (formType) => {
    // Here you can add save logic (API calls, etc.)
    console.log(`Saving ${formType} data:`, formData[formType]);
    setEditModes(prev => ({
      ...prev,
      [formType]: false
    }));
    // You can add success notification here
    alert(`${formType.replace('-', ' ').toUpperCase()} data saved successfully!`);
  };
  
  const handleInputChange = (formType, field, value) => {
    setFormData(prev => ({
      ...prev,
      [formType]: {
        ...prev[formType],
        [field]: value
      }
    }));
  };

  const renderForm = () => {
    switch(activeStep) {
      case "institute-profile":
        return (
          <div className="w-full max-w-xs sm:max-w-2xl lg:max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 sm:gap-x-16 lg:gap-x-52 gap-y-4 sm:gap-y-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Institute Name</label>
                <input 
                  type="text" 
                  placeholder="Official name" 
                  value={formData["institute-profile"].instituteName}
                  onChange={(e) => handleInputChange("institute-profile", "instituteName", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Address</label>
                <input 
                  type="text" 
                  placeholder="Complete Address" 
                  value={formData["institute-profile"].address}
                  onChange={(e) => handleInputChange("institute-profile", "address", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Contact Numbers</label>
                <input 
                  type="text" 
                  placeholder="Phone, WhatsApp" 
                  value={formData["institute-profile"].contactNumbers}
                  onChange={(e) => handleInputChange("institute-profile", "contactNumbers", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <input 
                  type="email" 
                  placeholder="Official email" 
                  value={formData["institute-profile"].email}
                  onChange={(e) => handleInputChange("institute-profile", "email", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Website</label>
                <input 
                  type="text" 
                  placeholder="Official site" 
                  value={formData["institute-profile"].website}
                  onChange={(e) => handleInputChange("institute-profile", "website", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Working Hours</label>
                <input 
                  type="text" 
                  placeholder="Office timings" 
                  value={formData["institute-profile"].workingHours}
                  onChange={(e) => handleInputChange("institute-profile", "workingHours", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Registration Authority</label>
                <input 
                  type="text" 
                  placeholder="Board, Ministry, GED, etc" 
                  value={formData["institute-profile"].registrationAuthority}
                  onChange={(e) => handleInputChange("institute-profile", "registrationAuthority", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Certificate Issued By</label>
                <input 
                  type="text" 
                  placeholder="GED, Board, University" 
                  value={formData["institute-profile"].certificateIssuedBy}
                  onChange={(e) => handleInputChange("institute-profile", "certificateIssuedBy", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Refund Policy</label>
                <input 
                  type="text" 
                  placeholder="Yes / No + conditions" 
                  value={formData["institute-profile"].refundPolicy}
                  onChange={(e) => handleInputChange("institute-profile", "refundPolicy", e.target.value)}
                  readOnly={!editModes["institute-profile"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["institute-profile"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
            </div>
            
            {/* Edit/Save Buttons */}
            <div className="flex justify-end mt-6 gap-3">
              <button
                onClick={() => handleEdit("institute-profile")}
                className="bg-[#2b2b2b] text-white px-4 py-1 rounded-md text-sm hover:bg-black transition font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleSave("institute-profile")}
                className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700 transition font-medium"
              >
                Save
              </button>
            </div>
          </div>
        );
      
      case "fee-structure":
        return (
          <div className="w-full max-w-xs sm:max-w-2xl lg:max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 sm:gap-x-16 lg:gap-x-52 gap-y-4 sm:gap-y-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Program Name</label>
                <input 
                  type="text" 
                  placeholder="Course/Program name" 
                  value={formData["fee-structure"].programName}
                  onChange={(e) => handleInputChange("fee-structure", "programName", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Total Fee</label>
                <input 
                  type="text" 
                  placeholder="Full program cost" 
                  value={formData["fee-structure"].totalFee}
                  onChange={(e) => handleInputChange("fee-structure", "totalFee", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Registration Fee</label>
                <input 
                  type="text" 
                  placeholder="One-time registration" 
                  value={formData["fee-structure"].registrationFee}
                  onChange={(e) => handleInputChange("fee-structure", "registrationFee", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Monthly Fee</label>
                <input 
                  type="text" 
                  placeholder="Monthly payment" 
                  value={formData["fee-structure"].monthlyFee}
                  onChange={(e) => handleInputChange("fee-structure", "monthlyFee", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Installment Options</label>
                <input 
                  type="text" 
                  placeholder="3 months, 6 months" 
                  value={formData["fee-structure"].installmentOptions}
                  onChange={(e) => handleInputChange("fee-structure", "installmentOptions", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Books/Materials</label>
                <input 
                  type="text" 
                  placeholder="Included/Additional cost" 
                  value={formData["fee-structure"].booksMaterials}
                  onChange={(e) => handleInputChange("fee-structure", "booksMaterials", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Exam Fee</label>
                <input 
                  type="text" 
                  placeholder="Included/Separate" 
                  value={formData["fee-structure"].examFee}
                  onChange={(e) => handleInputChange("fee-structure", "examFee", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Discount Policy</label>
                <input 
                  type="text" 
                  placeholder="Early bird, bulk discount" 
                  value={formData["fee-structure"].discountPolicy}
                  onChange={(e) => handleInputChange("fee-structure", "discountPolicy", e.target.value)}
                  readOnly={!editModes["fee-structure"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["fee-structure"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
            </div>
            
            {/* Edit/Save Buttons */}
            <div className="flex justify-end mt-6 gap-3">
              <button
                onClick={() => handleEdit("fee-structure")}
                className="bg-[#2b2b2b] text-white px-4 py-1 rounded-md text-sm hover:bg-black transition font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleSave("fee-structure")}
                className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700 transition font-medium"
              >
                Save
              </button>
            </div>
          </div>
        );
      
      case "program":
        return (
          <div className="w-full max-w-xs sm:max-w-2xl lg:max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 sm:gap-x-16 lg:gap-x-52 gap-y-4 sm:gap-y-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Program Title</label>
                <input 
                  type="text" 
                  placeholder="e.g., GED Preparation" 
                  value={formData["program"].programTitle}
                  onChange={(e) => handleInputChange("program", "programTitle", e.target.value)}
                  readOnly={!editModes["program"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Duration</label>
                <input 
                  type="text" 
                  placeholder="6 months, 1 year" 
                  value={formData["program"].duration}
                  onChange={(e) => handleInputChange("program", "duration", e.target.value)}
                  readOnly={!editModes["program"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Mode of Study</label>
                <select 
                  value={formData["program"].modeOfStudy}
                  onChange={(e) => handleInputChange("program", "modeOfStudy", e.target.value)}
                  disabled={!editModes["program"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                >
                  <option>Online</option>
                  <option>On-campus</option>
                  <option>Hybrid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Batch Size</label>
                <input 
                  type="text" 
                  placeholder="Maximum students per batch" 
                  value={formData["program"].batchSize}
                  onChange={(e) => handleInputChange("program", "batchSize", e.target.value)}
                  readOnly={!editModes["program"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Prerequisites</label>
                <input 
                  type="text" 
                  placeholder="Required qualifications" 
                  value={formData["program"].prerequisites}
                  onChange={(e) => handleInputChange("program", "prerequisites", e.target.value)}
                  readOnly={!editModes["program"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Schedule</label>
                <input 
                  type="text" 
                  placeholder="Days and timing" 
                  value={formData["program"].schedule}
                  onChange={(e) => handleInputChange("program", "schedule", e.target.value)}
                  readOnly={!editModes["program"]}
                  className={`w-full min-w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Program Description</label>
                <textarea 
                  placeholder="Detailed program information" 
                  rows="3" 
                  value={formData["program"].programDescription}
                  onChange={(e) => handleInputChange("program", "programDescription", e.target.value)}
                  readOnly={!editModes["program"]}
                  className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    !editModes["program"] ? 'bg-gray-50 cursor-not-allowed' : ''
                  }`}
                ></textarea>
              </div>
            </div>
            
            {/* Edit/Save Buttons */}
            <div className="flex justify-end mt-6 gap-3">
              <button
                onClick={() => handleEdit("program")}
                className="bg-[#2b2b2b] text-white px-4 py-1 rounded-md text-sm hover:bg-black transition font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleSave("program")}
                className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700 transition font-medium"
              >
                Save
              </button>
            </div>
          </div>
        );
      
      case "upload-leads":
        return (
          <div className="w-full max-w-2xl">
            <div className="grid grid-cols-1 gap-6">
              <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="mb-4">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="mb-4">
                  <label className="cursor-pointer">
                    <span className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">Choose CSV File</span>
                    <input type="file" className="hidden" accept=".csv,.xlsx" disabled={!editModes["upload-leads"]} />
                  </label>
                </div>
                <p className="text-gray-500 text-sm">Upload student leads CSV file</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Lead Source</label>
                  <select 
                    value={formData["upload-leads"].leadSource}
                    onChange={(e) => handleInputChange("upload-leads", "leadSource", e.target.value)}
                    disabled={!editModes["upload-leads"]}
                    className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      !editModes["upload-leads"] ? 'bg-gray-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <option>Website</option>
                    <option>Social Media</option>
                    <option>Referral</option>
                    <option>Advertisement</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Campaign</label>
                  <input 
                    type="text" 
                    placeholder="Marketing campaign name" 
                    value={formData["upload-leads"].campaign}
                    onChange={(e) => handleInputChange("upload-leads", "campaign", e.target.value)}
                    readOnly={!editModes["upload-leads"]}
                    className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      !editModes["upload-leads"] ? 'bg-gray-50 cursor-not-allowed' : ''
                    }`}
                  />
                </div>
              </div>
            </div>
            
            {/* Edit/Save Buttons */}
            <div className="flex justify-end mt-6 gap-3">
              <button
                onClick={() => handleEdit("upload-leads")}
                className="bg-[#2b2b2b] text-white px-4 py-1 rounded-md text-sm hover:bg-black transition font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleSave("upload-leads")}
                className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700 transition font-medium"
              >
                Save
              </button>
            </div>
          </div>
        );
      
      case "student-management":
        return (
          <div className="w-full max-w-4xl">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-700">Recent Student Inquiries</h3>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">Export Data</button>
            </div>
            <div className="bg-white border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Program Interest</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "John Smith", email: "john@email.com", program: "GED Program", status: "Pending", date: "2026-02-07" },
                    { name: "Sarah Johnson", email: "sarah@email.com", program: "High School Diploma", status: "Enrolled", date: "2026-02-06" },
                    { name: "Mike Wilson", email: "mike@email.com", program: "Adult Education", status: "Interested", date: "2026-02-05" }
                  ]
                    .filter(student => 
                      searchQuery === "" || 
                      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      student.program.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((student, index) => (
                      <tr key={index} className="border-t">
                        <td className="px-4 py-3 text-sm text-gray-600">{student.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{student.email}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{student.program}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            student.status === 'Enrolled' ? 'bg-green-100 text-green-800' :
                            student.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{student.date}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case "reports":
        return (
          <div className="w-full max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-700">Total Leads</h3>
                <p className="text-3xl font-bold text-blue-800">2,345</p>
                <p className="text-sm text-blue-600">+15% from last month</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-700">Conversions</h3>
                <p className="text-3xl font-bold text-green-800">456</p>
                <p className="text-sm text-green-600">19.4% conversion rate</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-700">Active Students</h3>
                <p className="text-3xl font-bold text-purple-800">1,234</p>
                <p className="text-sm text-purple-600">Across all programs</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border rounded-lg p-4">
                <h4 className="font-semibold text-gray-700 mb-3">Popular Programs</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">GED Preparation</span>
                    <span className="text-sm font-medium">45%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">High School Diploma</span>
                    <span className="text-sm font-medium">32%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Adult Education</span>
                    <span className="text-sm font-medium">23%</span>
                  </div>
                </div>
              </div>
              <div className="bg-white border rounded-lg p-4">
                <h4 className="font-semibold text-gray-700 mb-3">Lead Sources</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Website</span>
                    <span className="text-sm font-medium">40%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Social Media</span>
                    <span className="text-sm font-medium">35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Referral</span>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return <div>Select a step to view content</div>;
    }
  };
  return (
    <section className="flex flex-col min-h-screen">
      <section className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-8 py-3 bg-[#d9d9d9] gap-4 sm:gap-0">
        {/* Left Logo */}
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo" width={70} height={70} className="w-12 h-12 sm:w-[70px] sm:h-[70px]" />
        </div>

        {/* Center Search */}
        <div className="flex items-center gap-2 order-3 sm:order-2">
          <span className="text-[14px] text-[rgba(8,148,204,1)] hidden sm:inline">Search</span>

          <div className="flex items-center bg-white px-3 py-1 rounded-full w-[280px] sm:w-[380px]">
            <Image src="/search.png" alt="Search" width={22} height={22} />
            <input
              type="text"
              placeholder="Search student, institution, or course..."
              value={searchQuery}
              onChange={handleSearch}
              className="ml-2 w-full outline-none text-sm bg-transparent text-gray-600"
            />
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-5 order-2 sm:order-3">
          <Image src="/bell.png" alt="Notification" width={24} height={24} />
          <Image
            src="/logo2.png"
            alt="Profile"
            width={70}
            height={70}
            className="rounded-full border w-12 h-12 sm:w-[70px] sm:h-[70px]"
          />
        </div>
      </section>

      <section className="flex flex-col lg:flex-row flex-1">
        {/* Sidebar */}
        <div className="bg-gray-200 lg:min-h-full">
          <div className="p-2 lg:p-4 space-y-2">
            <div className="flex lg:flex-col gap-2 lg:gap-0 lg:space-y-2 overflow-x-auto lg:overflow-x-visible">
              {sidebarItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSidebarClick(item.step)}
                  className={`px-3 lg:px-4 py-2 text-sm rounded cursor-pointer whitespace-nowrap transition-colors ${
                    activeStep === item.step
                      ? "bg-blue-400 text-white"
                      : "text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center bg-white p-4 sm:p-6 lg:p-8">
          {/* Steps */}
          <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3 mb-6 sm:mb-8 justify-center overflow-x-auto">
            {steps.map((step) => (
              <div
                key={step.id}
                onClick={() => handleStepClick(step.id)}
                className={`min-w-[120px] sm:w-[150px] py-2 px-1 flex items-center justify-center rounded-full text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-colors ${
                  activeStep === step.id
                    ? "bg-[rgba(107,179,208,1)] text-white"
                    : "bg-[rgba(191,190,190,1)] text-gray-700 hover:bg-gray-400"
                }`}
              >
                {step.label}
              </div>
            ))}
          </div>

          {/* Dynamic Form Content */}
          <div className="flex justify-center">
            {renderForm()}
          </div>
        </div>
      </section>
    </section>
  );
}