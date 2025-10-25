import React, { useState } from 'react'

const Background = () => {
  const [text, settext] = useState("");

  const handleClicktext = () => {
    settext(
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil doloremque culpa aliquid eaque at velit cumque odit incidunt illo. Aperiam."
    );
  };

  return (
    <>
      <button className="custom-btn" onClick={handleClicktext}>
        show text
      </button>
      <p>{text}</p>
    </>
  )

}

export default Background