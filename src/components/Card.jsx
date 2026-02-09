import React from 'react'

const Card = ({item}) => {
  console.log(item)
  return (
    <>
      <div className='mt-4 my-3 p-3'>
          <div className="card bg-base-100 w-85 shadow-2xl mt-5 hover:scale-105 duration-200 cursor-pointer">
          <figure>
            <img
              className='w-70 rounded-2xl'
              src={item.image}
              alt="" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{item.name}</h2>
            <p>{item.titel}</p>
            <div className="card-actions flex justify-between">
              <h1 className='font-semibold text-2xl'>{item.Price} $</h1>
              <button className="btn btn-primary hover:bg-pink-400 hover:border-pink-400 duration-200 hover:shadow-pink-400">Buy Now</button>
            </div>
          </div>
        </div>
      </div> 
    </>
  )
}

export default Card
