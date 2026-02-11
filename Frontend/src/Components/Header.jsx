import { useEffect, useState } from "react";

const Header = () => {
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => res.json())
      .then(data => setTitle(data.title));
  }, []);

  return (
    <header className="p-4 bg-black text-white text-center">
      {title || "Loading header..."}
    </header>
  );
};

export default Header;
