"use client";
import { Button } from "@heroui/react";
import { ArrowLeft, ArrowUpRight } from "react-feather";

import logo from "../public/rem.jpg";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex w-full max-w-lg flex-col items-center">
        <img
          alt="Lost Rem"
          className="mb-6 h-56 w-56 rounded-3xl object-cover sm:h-64 sm:w-64"
          src={logo.src}
        />

        <h1
          className="text-5xl font-black tracking-tighter sm:text-7xl"
        >
          404
        </h1>
        <p
          className="mt-3 text-lg text-gray-500 sm:text-xl"
        >
          This place doesn't exist.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            as="a"
            className="p-6 rounded-full text-lg font-black text-white bg-gray-900 tracking-tighter"
            href="/"
            startContent={<ArrowLeft size={20} />}
            variant="shadow"
          >
            Home
          </Button>

          <Button
            as="a"
            className="p-6 rounded-full text-lg font-black text-gray-900 border-1 border-gray-300 shadow-none bg-transparent tracking-tighter"
            href="/goodstuff"
            endContent={<ArrowUpRight size={20} />}
            variant="shadow"
          >
            Good stuff
          </Button>
        </div>
      </div>
    </section>
  );
}
