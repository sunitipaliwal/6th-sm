import { useState } from "react"
import axios from "axios"
import {
  User,
  Monitor,
  HardDrive,
  Cpu,
  Clock,
  Server
} from "lucide-react"

export default function Work() {
  const [data, setData] = useState(null)

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/os")
    setData(res.data)
  }

  return (
    <div className="p-10">

      <div className="flex gap-4 mb-8 flex-wrap">
        <button onClick={fetchData} className="bg-blue-600 text-white px-4 py-2 rounded">
          Get OS Info
        </button>
      </div>

      {data && (
        <div className="space-y-4 text-lg">

          <div className="flex items-center gap-3">
            <Monitor />
            <span>Platform: {data.platform}</span>
          </div>

          <div className="flex items-center gap-3">
            <HardDrive />
            <span>Free Memory: {data.freeMem}</span>
          </div>

          <div className="flex items-center gap-3">
            <Cpu />
            <span>Total Memory: {data.totalMem}</span>
          </div>

          <div className="flex items-center gap-3">
            <Clock />
            <span>Uptime: {data.uptime}</span>
          </div>

          <div className="flex items-center gap-3">
            <Server />
            <span>Hostname: {data.hostname}</span>
          </div>

          <div className="flex items-center gap-3">
            <User />
            <span>User: {data.userInfo}</span>
          </div>

        </div>
      )}
    </div>
  )
}
