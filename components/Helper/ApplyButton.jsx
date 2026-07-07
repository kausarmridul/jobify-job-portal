"use client";
import { ToastContainer, toast } from "react-toastify";
const ApplyButton = () => {
  return (
    <div>
      <button
        className="px-10 rounded-lg py-3 bg-blue-600 text-white font-semibold transition-all duration-300 hover:bg-blue-900"
        onClick={() => toast.success("Apply Successfull")}
      >
        Apply Now
      </button>
      <ToastContainer autoClose={3000} pauseOnFocusLoss={false} />
    </div>
  );
};

export default ApplyButton;
