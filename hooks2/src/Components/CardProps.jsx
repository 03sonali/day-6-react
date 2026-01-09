import React from "react";

const CardProps = (props) => {
  return (
    <div>
      {
        <>
          <div className="w-50 d-flex">
            <div className="w-35">
              <img src={props.src} alt="" />
            </div>
            <div className="w-65 title">
              <div className="section">
                <h2>{props.fname}</h2>
                <span className="status__icon">
                  {props.status === "Alive" ? (
                    <span className="icon-green"></span>
                  ) : (
                    <span className="icon-red"></span>
                  )}
                  {props.status}-{props.firstseen}
                </span>
              </div>
              <div className="section1 demo1">
                <span className="text-gray">Last Known Location :</span>
              </div>
              <a
                href="noopener norefferrer"
                target="_blank"
                className="section3"
              >
                {props.lastseen}
              </a>
              <div className="section4">
                <span className="text-gray demo1">First Seen in:</span>
              </div>
              <a
                href="noopener norefferrer"
                target="_blank"
                className="section4"
              >
                {props.firstseen}
              </a>
            </div>
          </div>
        </>
      }
    </div>
  );
};

export default CardProps;
