import React from "react";
const Card = ({ name, email, id }) => {
  return (
    <div className="bg-light-blue dib br3 pa3 ma3 grow bw2 shadow-5 tc">
      <img src={`https://robohash.org/${id}?size=200x200`} alt="robot" />
      {/* <img src={`https://picsum.photos/200?random=${id}`} alt="robot" /> */}
      <div>
        <h2>{name}</h2>
        <p>{email}</p>
      </div>
    </div>
  );
};
export default Card;
