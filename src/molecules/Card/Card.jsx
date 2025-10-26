import React, { isValidElement } from "react";

const Card = ({ className, header, body, footer, children }) => {
  const isHeaderElement = isValidElement(header);
  const isBodyElement = isValidElement(body);
  const isFooterElement = isValidElement(footer);

  return (
    <div className={"card m-lg p-lg " + className}>
        {children ? children : (
          <>
            {isHeaderElement ? header : <header className="card__header">{header}</header>}
            {isBodyElement ? body : <section className="card__body">{body}</section>}
            {isFooterElement ? footer : <footer className="card__footer">{footer}</footer>}
          </>
        )}
    </div>
  );
};

export default Card;
