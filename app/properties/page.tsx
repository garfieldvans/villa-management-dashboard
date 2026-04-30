"use client"

import React, { useEffect, useState } from "react"
import "./properties.css"
import PropertiesTable from "@/components/properties/properties-table"
import { IconButton, InputBase, Paper } from "@mui/material"
import { PiMagnifyingGlass } from "react-icons/pi"
import Link from "next/link"

export default function Properties() {

  const [properties, setProperties] = useState<any[]>([])
  const [filtered, setFiltered] = useState<any[]>([])

  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")

  useEffect(() => {
    fetch("/api/properties")
      .then(res => res.json())
      .then(data => {
        setProperties(data)
        setFiltered(data)
      })
  }, [])

  useEffect(() => {

    let result = properties

    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== "all") {
      result = result.filter((p) => p.status === status)
    }

    setFiltered(result)

  }, [search, status, properties])


  const totalAll = properties.length
  const totalAvailable = properties.filter(p => p.status === "available").length
  const totalBooked = properties.filter(p => p.status === "booked").length


  return (
    <div className="main-container">
      <div className="main-content p-3">

        <div className="content-section p-2">

          <div className="flex gap-2 justify-between">

            <Paper
              sx={{ p: "2px 4px", display: "flex", alignItems: "center", width: 400 }}
            >

              <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder="Search properties"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <IconButton>
                <PiMagnifyingGlass size={20} />
              </IconButton>

            </Paper>


            <Link href="/properties/create" className="btn-primary">
              Add property
            </Link>

          </div>


          <div className="filter-option">

            <button
              className={`btn-filter ${status === "all" ? "active" : ""}`}
              onClick={() => setStatus("all")}
            >
              All ({totalAll})
            </button>

            <button
              className={`btn-filter ${status === "available" ? "active" : ""}`}
              onClick={() => setStatus("available")}
            >
              Available ({totalAvailable})
            </button>

            <button
              className={`btn-filter ${status === "booked" ? "active" : ""}`}
              onClick={() => setStatus("booked")}
            >
              Booked ({totalBooked})
            </button>

          </div>


          <div className="section-content mt-6">
            <PropertiesTable properties={filtered} />
          </div>

        </div>
      </div>
    </div>
  )
}