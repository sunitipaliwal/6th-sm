import logo from "../assets/logo.png"

function Navbar() {
  return (
    <div className="relative flex items-center px-6 py-4 bg-black text-white">
      
      
      <div className="flex items-center gap-2">
        <img src={logo} alt="logo" className="h-8 w-8" />
        <span className="font-bold text-xl">FS Notes</span>
      </div>

      
      <div className="absolute left-1/2 -translate-x-1/2 text-lg">
        Home
      </div>

    </div>
  )
}

export default Navbar
