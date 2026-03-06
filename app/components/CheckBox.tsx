"use client";

import { FC, useState } from "react";

interface ICeckBoxProps {
  onChange: (checked: boolean) => void;
  isValid?: boolean;
}

const CheckBox: FC<ICeckBoxProps> = ({ onChange, isValid }) => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="relative flex items-center gap-2">
      <input
        type="checkbox"
        id="terms"
        onChange={(e) => {
          setChecked(e.target.checked);
          onChange(e.target.checked);
        }}
        checked={checked}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div
        className={`w-[30px] h-[30px] flex items-center justify-center border-2 rounded ${
          !isValid
            ? "border-red-500 bg-[#232829]"
            : checked
              ? "border-accent bg-[#232829]"
              : "border-gray-300"
        }`}
      >
        {checked && (
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="#FDB056"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </div>
    </div>
  );
};

export default CheckBox;
