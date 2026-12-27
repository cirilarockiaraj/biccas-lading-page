import React from 'react'

const Feature = ({feature}) => {
  return (
    <div className='card'>
      <img src={feature.image} alt={feature.title} />
      <h2>{feature.title}</h2>
      <p>{feature.description}</p>
    </div>
  )
}

export default Feature
