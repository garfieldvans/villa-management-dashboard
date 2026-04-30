"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { IconButton, InputBase, Paper } from "@mui/material"
import { PiMagnifyingGlass } from "react-icons/pi"

export default function SelectVillaPage() {

  const [villas, setVillas] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const router = useRouter()

  useEffect(() => {

    fetch("/api/properties")
      .then(res => res.json())
      .then(data => setVillas(data))

  }, [])

  const filteredVillas = villas.filter((villa) =>
    villa.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="main-container">

      <div className="main-content p-4">
        <div className="content-section p-2">

          <h2 className="text-xl font-semibold mb-4">
            Select Unit
          </h2>

          <Paper
            sx={{ p: "2px 4px", display: "flex", alignItems: "center", width: 400 }}
          >
            <IconButton>
              <PiMagnifyingGlass size={20} />
            </IconButton>
            <InputBase
              sx={{ flex: 1 }}
              placeholder="Search unit..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className=""
            />
          </Paper>

          <div className="grid grid-cols-3 gap-4 mt-6">

            {filteredVillas.map((villa) => (

              <Paper
                sx={{}}
                key={villa.id}
                className="rounded-lg p-4 cursor-pointer hover-default"
                onClick={() => router.push(`/frontdesk/${villa.id}`)}
              >

                <h3 className="font-semibold">
                  {villa.name}
                </h3>

                <p className="text-sm text-gray-500">
                  Capacity: {villa.capacity}
                </p>

                <p className="text-sm">
                  IDR {villa.price.toLocaleString()} / night
                </p>

              </Paper>

            ))}

          </div>

        </div>

      </div>
    </div>
  )
}