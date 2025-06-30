"use client";

import React, { useState, useRef } from "react";
import { Button, message } from "antd";
import { useRouter } from "next/navigation";
import { ArrowLeft2 } from "iconsax-reactjs";

const OTPInput = ({ length = 8, onChange }) => {
  const [otpValues, setOtpValues] = useState(Array(length).fill(""));
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    const char = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    if (!char) return;

    const newOtp = [...otpValues];
    newOtp[index] = char.slice(-1);
    setOtpValues(newOtp);
    onChange(newOtp.join(""));

    if (index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otpValues];
      if (newOtp[index]) {
        newOtp[index] = "";
        setOtpValues(newOtp);
        onChange(newOtp.join(""));
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData
      .getData("text")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, length);
    const newOtp = paste.split("");
    for (let i = 0; i < length; i++) {
      inputsRef.current[i].value = newOtp[i] || "";
    }
    setOtpValues(
      [...newOtp, ...Array(length - newOtp.length).fill("")].slice(0, length)
    );
    onChange(paste);
  };

  return (
    <div
      className="flex items-center justify-center gap-3 mt-8"
      onPaste={handlePaste}
    >
      {otpValues.map((val, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          type="text"
          maxLength={1}
          value={val}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="w-12 h-12 text-center border border-[#D9D9D9] rounded-md text-lg font-medium text-[#121613] focus:outline-none focus:ring-2 focus:ring-[#36BC69]"
        />
      ))}
    </div>
  );
};

const BillingCode = () => {
  const router = useRouter();
  const [otp, setOtp] = useState("");

  const handleVerify = () => {
    if (otp.length !== 8) {
      message.error("Please enter the 8-digit code");
      return;
    }

    message.success("Code accepted!");
    // TODO: API logic
  };

  return (
    <div className="min-h-screen bg-[#EDF7ED] w-full flex items-center justify-center px-4">
      <div className="bg-white  flex justify-between flex-col rounded-xl shadow p-10  w-[70rem] h-[70vh] text-center">
        <div>
          <h2 className="text-xl font-semibold text-black mb-2">Enter Code</h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter the 8-digit alphanumeric code <br /> generated on the Merchant
            Dashboard.
          </p>
          <div>
            <OTPInput length={8} onChange={setOtp} />
          </div>
        </div>

        <div className="flex flex-col justify-between items-center gap-3">
          <Button
            type="primary"
            block
            size="large"
            className=" !rounded-lg !w-[27rem]"
            onClick={handleVerify}
          >
            Verify
          </Button>
          <button
            onClick={() => router.back()}
            className="mt-4 text-sm text-gray-600 flex justify-center items-center font-medium "
          >
            <ArrowLeft2 size={18} /> Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingCode;
