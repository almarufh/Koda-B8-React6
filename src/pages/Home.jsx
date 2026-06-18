import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { LuAlignJustify, LuSearch, LuBell, LuStar } from "react-icons/lu";
import { Link } from 'react-router';
import { FaQrcode } from "react-icons/fa";
import { IoCreateOutline } from "react-icons/io5";

function Home() {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/db/db.json')
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  function Navbar() {
    return (
      <div className="flex gap-2 items-center shadow-2xl w-full p-4 justify-between">
        <div className="flex items-center gap-4">
          <LuAlignJustify size={24} />
          <span className='font-bold text-[24px] mr-4'>Medium</span>
          <LuSearch size={24} color="gray" />
          <input type="text" placeholder='Search' className='outline-hidden text-[12px] text-gray-900' />
        </div>
        <div className="flex items-center gap-4 pr-4">
          <div className="flex items-center bg-black gap-2 px-4 py-2 rounded-full mr-4">
            <FaQrcode color="white" />
            <span className="text-white text-[14px]">Get app</span>
          </div>
          <IoCreateOutline size={24}/>
          <span>Write</span>
          <LuBell size={24} />
          <div className="flex items-center justify-center w-10 h-10 border rounded-full">
            <span>A</span>
          </div>
        </div>
      </div>
    )
  }

  function Header() {
    return (
      <div className="flex items-center text-[12px] w-fit mx-auto gap-2 py-4">
        <LuStar color='gold' />
        <span>Get unlimited access to the best of Medium for less than $1/week.</span>
        <Link className='font-semibold decoration underline'>Become a member</Link>
      </div>
    )
  }

  function LeftCard({ judul, date, onClick }) {
    return (
      <div className="flex flex-col pl-3 gap-2 cursor-pointer p-4 border-b hover:bg-gray-50" onClick={onClick}>
        <span className="font-bold text-[16px]">{judul}</span>
        <div className="flex gap-4">
          <LuStar color='gold' />
          <span className="text-[12px] text-[gray]">{date}</span>
        </div>
      </div>
    )
  }

  function RightCard({ judul, date }) {
    return (
      <div className="flex flex-col gap-1 border-b pb-2">
        <span className="font-bold text-[14px]">{judul}</span>
        <span className="text-[12px] text-[gray]">{date}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <Navbar />
      <Header />
      <div className="grid grid-cols-[60%_40%] gap-10 px-20">
        <div className="flex flex-col border">
          <div className="p-4 border-b font-bold text-[12px]">For you</div>
          {articles.map((item) => (
            <LeftCard 
              key={item.slug}
              judul={item.tittle}
              date={item.updated}
              onClick={() => navigate(`/article/${item.slug}`)}
            />
          ))}
        </div>
        <div className="flex flex-col p-4 gap-4">
          <span className='font-semibold text-[18px]'>Staff Picks</span>
          {articles.map((item) => (
            <RightCard key={item.slug} judul={item.tittle} date={item.updated} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home;