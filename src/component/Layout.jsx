import { Outlet } from 'react-router';
import { 
  LuAlignJustify,
  LuSearch, 
  LuBell,
  LuStar,
} from "react-icons/lu";
import { Link } from 'react-router';
import { FaQrcode } from "react-icons/fa";
import { IoCreateOutline } from "react-icons/io5";
import IconReact from '../assets/react.svg'

export default function Layout() {
  function Navbar () {
    return (
      <div className="flex gap-2 items-center shadow-2xl w-full p-4 justify-between">
          <div className="flex items-center gap-4 ">
            <LuAlignJustify size={24} />
            <span className='font-bold text-[24px] mr-4'>Medium</span>
            <LuSearch size={24} color="gray" />
            <input type="text" placeholder='Search' className=' outline-hidden text-[12px] text-gray-900 ' />
          </div>
          <div className="flex items-center gap-4 pr-4 ">
            <div className="flex items-center bg-black gap-2 px-4 py-2 rounded-full mr-4 ">
              <FaQrcode color="white" />
              <span className="text-white text-[14px] ">Get app</span>
            </div>
            <IoCreateOutline size={24}/>
            <span>Write</span>
            <LuBell size={24} />
            <div className="flex items-center justify-center w-10 h-10 border rounded-full ">
              <span>A</span>
            </div>
          </div>
      </div>      
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}