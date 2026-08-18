import React from 'react'

function Fotos({ fotos }) {
  const [id, title, description, price, link, image] = fotos;
  return (
    <div className='foto'>
      <div>
        <img src={image} height={150} width={250} />
        <h4 className='title'>{title}</h4>
        <h5>{description}</h5>
        <h3>{price}</h3>
        <h6>{link}</h6>
        <a href={link}>Satın almak için</a>
      </div>
    </div>
  )
}

export default Fotos