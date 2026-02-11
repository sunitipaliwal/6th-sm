import { useEffect, useState } from "react";

const Footer = () => {
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/2")
      .then(res => res.json())
      .then(data => setText(data.title));
  }, []);

  return (
    <footer className="p-4 bg-gray-800 text-white text-center">
      {text || "Loading footer..."}
    </footer>
  );
};

export default Footer;
