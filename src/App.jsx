import React, { useState } from 'react'
import { FaBars } from "react-icons/fa";
import { FaMoon, FaSun } from "react-icons/fa";
const App = () => {
  const [seidbarOpen, setSeidbarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navItems = [
    { name: "Dashboards", icon: "📊" },
    { name: "Projects", icon: "📒" },
    { name: "Calendars", icon: "📋" },
    { name: "Documents", icon: "📄" },
    { name: "Reports", icon: "📈" },
  ]

  const card = [
    {
      title: "Ali Karimov",
      content: "Frontend dasturchi. React, Tailwind CSS va Bootstrap bilan ishlaydi. Admin panel UI qismlarini ishlab chiqadi."
    },
    {
      title: "Dilshod Rahmonov",
      content: "Backend dasturchi. Node.js, Express va MongoDB bilan ishlaydi. API va server logikasini boshqaradi."
    },
    {
      title: "Malika Ismoilova",
      content: "UI/UX dizayner. Figma orqali admin panel dizaynlarini tayyorlaydi va foydalanuvchi tajribasini yaxshilaydi."
    },
    {
      title: "Jasur Tursunov",
      content: "Admin panel menejeri. Foydalanuvchilarni boshqarish, rollar va ruxsatlarni sozlash bilan shug‘ullanadi."
    },
    {
      title: "Shohruh Abdullayev",
      content: "Full Stack dasturchi. Frontend va backend qismlarini integratsiya qiladi, loyiha arxitekturasini yaratadi."
    },
    {
      title: "Zarina Qodirova",
      content: "Content manager. Admin panelga ma’lumotlar kiritadi va kontentni doimiy yangilab boradi."
    },
    {
      title: "Bekzod Nurmatov",
      content: "DevOps muhandisi. Serverlar, deploy va xavfsizlik sozlamalari bilan shug‘ullanadi."
    },
    {
      title: "Madina Yo‘ldosheva",
      content: "HR mutaxassisi. Xodimlar ro‘yxati, rollar va hujjatlarni admin panel orqali boshqaradi."
    },
    {
      title: "Azizbek Shukurov",
      content: "Ma’lumotlar tahlilchisi. Statistikalar va hisobotlarni tayyorlaydi, admin panel analytics qismini yuritadi."
    },
    {
      title: "Shahnoza Raximova",
      content: "Qo‘llab-quvvatlash mutaxassisi. Foydalanuvchi murojaatlarini ko‘rib chiqadi va tizimdagi muammolarni hal qiladi."
    },
  ];

  return (
    <div className={`flex h-screen bg-gray-100 ${darkMode ? "dark" : ""} dark:bg-gray-900`}>
      {/* seidbar  */}

      <div className={`fixed bg-white w-64 h-screen shadow  ${seidbarOpen ? "translate-x-0" : "-translate-x-64"} lg:translate-x-0 lg:static dark:bg-gray-900`}>
        <div className='p-4 flex justify-between border-b'>
          <div className=' text-xl font-bold dark:text-white'>LOGO</div>
          <button className='p-2 text-xl font-bold dark:text-white' onClick={() => setSeidbarOpen(false)}>X</button>
        </div>
        {/* navigation bar */}
        <div className='p-4 space-y-4'>
          {navItems.map((item, index) => (
            <div key={index} className='flex items-center p-2 hover:bg-gray-200 rounded cursor-pointer'>
              <span className='mr-2 text-2xl dark:text-white'>{item.icon}</span>
              <span className='dark:text-white dark:hover:text-black'>{item.name}</span>
            </div>
          ))}
        </div>
        {/* dark module */}
        <div className="absolute bottom-0 left-0 w-full p-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded bg-gray-300 dark:bg-gray-700 text-black dark:text-white hover:opacity-80 transition"
          >
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </div>

      {/* main area  */}
      <main className='flex-1'>
        <header className='bg-white flex justify-between p-4 dark:bg-gray-900 shadow dark:text-white'>
          <button
            className="lg:hidden dark:text-white"
            onClick={() => setSeidbarOpen(!seidbarOpen)}
          >
            <FaBars size={24} />
          </button>

          <h1 className=' text-xl font-bold'>Dashboard</h1>
          <div className='bg-gray-400 w-10 h-10 rounded-full'>

          </div>
        </header>
        <div className='p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {/* all card  */}
          {card.map((item, index) => (
            <div key={index} className='bg-white p-4 rounded shadow dark:bg-gray-800 dark:text-white'>
              <h2 className='text-lg font-bold'>{item.title}</h2>
              <p className='text-lg p-1 text-gray-700 dark:text-gray-300'>{item.content}</p>
            </div>
          ))}

        </div>
      </main>


    </div>
  )
}

export default App