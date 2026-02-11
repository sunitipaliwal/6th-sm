import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div className="bg-blue-700 text-white p-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/9/9e/ABES_Engineering_College_logo.png"
          alt="logo"
          className="w-10"
        />
        <h1 className="font-bold">ABES Engineering College</h1>
      </div>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/work">Work</Link>
      </div>
    </div>
  )
}
