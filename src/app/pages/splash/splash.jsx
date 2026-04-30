"use client";
import Image from "next/image";
import Link from "next/link";

export default function Splash() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      
      {/* Logo */}
      <div className="mb-8">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={120}
          height={120}
          className="mx-auto"
        />
      </div>

      {/* Text */}
     <p className="text-black text-xl sm:text-2xl font-semibold mb-10">
  AI-powered tool to take education leads to admission.
</p>
      {/* Buttons */}
      <div className="flex gap-4">
        <Link href="/signin">
          <button className="px-6 py-2 rounded-lg bg-black text-white hover:bg-gray-600 transition">
            Sign In
          </button>
        </Link>
        <Link href="/register">
          <button className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-200 transition">
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}
