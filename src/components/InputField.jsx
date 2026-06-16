export default function InputField({
    label,
    type = "text",
    value,
    onChange,
    error,
  }) {
    return (
      <div className="mb-5">
        <div className="relative">
          <label className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-xs text-[#6C25FF]">
            {label}
          </label>
  
          <input
            type={type}
            value={value}
            onChange={onChange}
            className="w-full h-12 border border-gray-300 rounded-md px-3 outline-none"
          />
        </div>
  
        {error && (
          <p className="text-red-500 text-xs mt-1">
            {error}
          </p>
        )}
      </div>
    );
  }