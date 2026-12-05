import React from 'react'

const illust =[
  {
    id:1,
    img: '/img/waiting.png',
    numb: "0",
    title:"On Waiting List",
  },
  {
    id:2,
    img: '/img/upcoming.png',
    numb: "0",
    title:"Upcoming",
  },
  {
    id:3,
    img: '/img/ongoing.png',
    numb: "1",
    title:"Ongoing",
  },
  {
    id:4,
    img: '/img/online.png',
    numb: "2",
    title:"Online",
  },
  {
    id:5,
    img: '/img/class.png',
    numb: "0",
    title:"Classroom-Led",
  },
  {
    id:6,
    img: '/img/hybrid.png',
    numb: "0",
    title:"Hybrid",
  },
  {
    id:7,
    img: '/img/complete.png',
    numb: "1",
    title:"Completed",
  },
  {
    id:8,
    img: '/img/total.png',
    numb: "2",
    title:"Total Activities",
  },
]

const Summary = () => {
  return (
    <div className='flex flex-col w-full items-center '>
      <p className='text-[23px] font-normal text-[gray]'>Overview of your activities</p>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-14 items-center '>
        {
          illust.map((vec)=>(
            <div key={vec.id} className='flex flex-col items-center'>
              <img src={vec.img} alt="" className='h-[150px]'/>
              <h1 className='text-[28px]'>{vec.numb}</h1>
              <p className='text-[15px]'>{vec.title}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Summary
