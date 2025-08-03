import React from "react";
const HighlightText = ({ text }) => {
    return (
        <span className="font-bold bg-gradient-to-r from-blue-5 via-caribbeangreen-25 to-blue-50 bg-clip-text text-transparent
            ">
            {" "}
            {text}
        </span>
    )
}
export default HighlightText;