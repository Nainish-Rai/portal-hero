import Navbar from "@/components/Navbar";
import Image from "next/image";
import React from "react";

type Props = {};

function Home({}: Props) {
  return (
    <div className="bg-[url('/bg.avif')] bg-[#f7f7f7] bg-top bg-cover bg-no-repeat flex flex-col items-center justify-center relative min-h-[20vh]">
      <Navbar />
      <Image
        src="/star.svg"
        className="absolute top-0 z-0 left-0"
        width={1800}
        height={100}
        alt="star"
      />
      <div className="flex  flex-col pt-48 items-center">
        <h1 className="text-3xl md:text-4xl max-w-3xl lg:text-5xl text-white tracking-wide text-center">
          Your beautiful freelance toolkit. <br /> From sending proposals to
          getting paid
        </h1>
        <p className="max-w-2xl text-center text-white mt-6 font-inter">
          Make your services stand out by presenting them with finesse. <br />{" "}
          Forget emailing PDFs, late payments, or not hearing back. Use Portal
          to send <br /> branded digital proposals, collect payments worldwide,
          run subscription-based <br /> services, transfer large deliverables, &
          more.{" "}
        </p>
        <button className="w-32 h-12 bg-white shadow rounded-full text-indigo-800  tracking-wide mt-12 cursor-pointer active:scale-95 hover:bg-gray-100 transition-all duration-100">
          Join Beta
        </button>
      </div>

      <div className="bg-white p-4 mt-16 z-50 shadow-2xl overflow-hidden rounded-4xl w-[900px] h-[500px]">
        <Image
          src="/app.webp"
          alt="Example"
          width={500}
          height={500}
          className="object-cover rounded-3xl shadow z-50 w-full h-full"
        />
      </div>
      <Image
        src="/blur.avif"
        alt="New Example"
        width={500}
        height={800}
        className="object-cover object-top z-10 -mt-24 w-full h-full"
      />
      <div className="h-screen -mt-1 z-0 w-full bg-[#f7f7f7]">
        <p className="mt-48 max-w-3xl mx-auto text-center text-gray-700">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem cum
          repudiandae dignissimos laudantium necessitatibus ratione fuga. Ea
          aliquid nam reiciendis amet error quia magnam non, a ratione, impedit
          quos nulla?
        </p>
      </div>
    </div>
  );
}

export default Home;
