import { X } from "lucide-react";

function ConfirmPopup({
    message = "Are you Sure?",
    response = (res) => {},
    closeWindow = () => {},
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-2xl shadow-lg w-80 p-5 relative">
        
        {/* Close (X) Button */}
        <button onClick={()=>closeWindow()}
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-800">
          <X size={20} />
        </button>

        {/* Message */}
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
         {message}
        </h2>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button onClick={()=>response(false)}
           className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700">
            No
          </button>
          <button onClick={()=>response(true)}
          className="px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white">
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmPopup;
