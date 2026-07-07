"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";

const User = ({ session }) => {
  return (
    <div
      onClick={() =>
        signOut({ callbackUrl: `${process.env.NEXT_PUBLIC_URL}/signup` })
      }
      className="cursor-pointer"
    >
      <Image
        width={50}
        height={50}
        src={`${session?.user?.image}`}
        alt="User"
        className="w-12.5 h-12.5 rounded-full"
      />
    </div>
  );
};

export default User;
