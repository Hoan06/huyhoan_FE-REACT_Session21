import React from "react";

export default function Bai7() {
  return (
    <div>
      <div className="flex justify-center items-center h-screen">
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="bg-[rgb(217,70,239)] text-white text-center py-4 rounded-lg shadow-md"
              style={{ width: "200px" }}
            >
              0{i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
