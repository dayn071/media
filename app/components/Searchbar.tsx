import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/feature/searchSlice";

const Searchbar = () => {
  const [search, setSearch] = useState("");

  const dispatch = useDispatch()
  


  const handleSubmit = (e:any) => {
    e.preventDefault()
    dispatch(setQuery(search))
    setSearch("")
  }
  return (
    <div className="m-5">
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input value={search} onChange={(e) => {
            setSearch(e.target.value)
        }} type="text" placeholder="Search anything..." className="border-2 border-gray-950 rounded-md placeholder:ps-2 p-2 w-full"/>
        <button className="bg-gray-900 text-white w-30 rounded-md text-xl align-middle cursor-pointer active:scale-90" >Search</button>
      </form>
    </div>
  );
};

export default Searchbar;
