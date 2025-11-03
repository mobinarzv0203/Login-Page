export default function InputField({ label, type, value, onChange, error, placeholder }) {
  return (
    <div className="mb-5">
      <label className="block text-sm fornt-medium text-gray-700 mb-1">{label}</label>
      <input type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
          error
          ? "border-red-500 focus:ring-red-400"
          : "border-gray-300 focus:ring-blue-400"
          }`} />
      {error && <p className="text-red-500 text-xs mt-1"> {error}</p>}
    </div>
  )
}