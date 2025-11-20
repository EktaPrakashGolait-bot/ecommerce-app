import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import Newsletterbox from "../components/Newsletterbox";
const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 mt-16 border-t">
        <Title text1={"About"} text2={"Us"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_icon}
          alt=""
        />

        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Amazon.com, Inc., doing business as Amazon, is an American
            multinational technology company engaged in e-commerce, cloud
            computing, online advertising, digital streaming, and artificial
            intelligence
          </p>
          <p>
            Free shipping on millions of items. Get the best of Shopping and
            Entertainment with Prime. Enjoy low prices and great deals on the
            largest selection of ...
          </p>
          <b className="text-gray-800">Our Mission </b>
          <p>
            Our mission is AmaZone is to empower customers with
            choice,convenience,anythink easy to available ...{" "}
          </p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={"Why"} text2={"Choose Us"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm m-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quantity Ansurance</b>
          <p className="text-gray-600">
            {" "}
            AmaZone View open jobs. Warehouse and Hourly Jobs. Search open jobs
            and learn about job opportunities at.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience</b>
          <p className="text-gray-600">
            {" "}
            AmaZone Amazon warehouses and stores.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Sevice className="text-gray-600" </b>
          <p className="text-gray-600">
            {" "}
            AmaZone Search open jobs and learn about job opportunities at
            Amazon.
          </p>
        </div>
      </div>
      <Newsletterbox />
    </div>
  );
};

export default About;
