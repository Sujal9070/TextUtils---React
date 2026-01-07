import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
  };

  const handleClearClick = () => {
    setText("");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <>
      <div className="container my-3">
        <h1>{props.heading}</h1>

        <textarea
          className="form-control"
          value={text}
          rows="8"
          onChange={handleOnChange}
        ></textarea>

        <button className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>
          Uppercase
        </button>
        <button className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>
          Lowercase
        </button>
        <button className="btn btn-danger mx-2 my-2" onClick={handleClearClick}>
          Clear
        </button>
      </div>

      <div className="container my-3">
        <h2>Text Summary</h2>
        <p>{wordCount} words and {text.length} characters</p>
        <p>{(0.008 * wordCount).toFixed(2)} minutes read</p>
      </div>
    </>
  );
}
