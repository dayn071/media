"use client";

import React from "react";
import { fetchGifs, fetchPhotos, fetchVideos } from "./api/mediaApi";
import Searchbar from "./components/Searchbar";
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";

const page = () => {
  return (
    <div className="w-full">
      <Searchbar/>
      <Tabs/>
      <ResultGrid/>
    </div>
  );
};

export default page;
