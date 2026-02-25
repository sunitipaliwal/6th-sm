import { useState } from "react";

const Card = ({ title }) => {
  const [width, setWidth] = useState(64); // tailwind w-64

  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="font-semibold mb-2">{title}</h2>

      <div
        className="h-24 bg-blue-300 mb-3"
        style={{ width: width }}
      />

      <div className="flex gap-2">
        <button
          onClick={() => setWidth(width + 20)}
          className="px-2 py-1 bg-green-500 text-white rounded"
        >
          +
        </button>

        <button
          onClick={() => setWidth(width - 20)}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          -
        </button>
      </div>
    </div>
  );
};

export default Card;
