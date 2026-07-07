"use client";
import { assets } from "@/assets";
import Image from "next/image";
import { signIn } from "next-auth/react";

const SignUpPage = () => {
  return (
    <div className="overflow-hidden h-[80vh] flex flex-col items-center justify-center">
      {/* Image */}
      <Image src={assets.chair} alt={"Chair"} width={400} height={200} />
      {/* SigbUp Button */}
      <button
        onClick={() => {
          signIn("google", { callbackUrl: process.env.NEXT_PUBLIC_URL });
        }}
        className="px-12 py-3 mt-8 bg-purple-700 hover:bg-purple-900 transition-all duration-300 rounded-lg text-white"
      >
        Sign Up Now
      </button>
    </div>
  );
};

export default SignUpPage;
