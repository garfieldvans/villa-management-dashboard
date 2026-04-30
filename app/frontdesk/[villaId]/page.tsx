"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { Paper, TextField } from "@mui/material"
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Dayjs } from "dayjs";

export default function ReservationPage({
  params,
}: {
  params: Promise<{ villaId: string }>
}) {

  const { villaId } = use(params)

  const [villa, setVilla] = useState<any>(null)

  const [guestName, setGuestName] = useState("")
  const [guestContact, setGuestContact] = useState("")
  const [checkIn, setCheckIn] = useState<Dayjs | null>(null)
  const [checkOut, setCheckOut] = useState<Dayjs | null>(null)
  const [totalPrice, setTotalPrice] = useState(0)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  useEffect(() => {

    fetch(`/api/properties/${villaId}`)
      .then(res => res.json())
      .then(data => setVilla(data))

  }, [villaId])


  useEffect(() => {

    if (!checkIn || !checkOut || !villa) {
      setTotalPrice(0)
      return
    }

    const diff = checkOut.diff(checkIn, "day")

    if (diff > 0) {
      setTotalPrice(diff * villa.price)
    } else {
      setTotalPrice(0)
    }

  }, [checkIn, checkOut, villa])

  async function handleSubmit(e: any) {

    e.preventDefault()

    setLoading(true)
    setError("")

    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        villaId,
        guestName,
        guestContact,
        checkIn: checkIn?.toISOString(),
        checkOut: checkOut?.toISOString()
      })
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data.message)
      setLoading(false)
      return
    }

    router.push("/frontdesk")
    router.refresh()

  }

  return (
    <div className="main-container">
      <div className="main-content p-2 w-full mx-auto">
        <div className="content-section p-6">

          {villa && (
            <Paper sx={{ p: 2 }} className="flex items-center gap-4 mb-6">
              <img
                src={villa.photos?.[0]}
                className="w-40 h-28 object-cover rounded-lg"
              />
              <div className="flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {villa.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {villa.address}
                  </p>
                </div>

                <div className="text-sm text-gray-600">
                  Capacity : {villa.capacity}
                  <br />
                  Price : IDR {villa.price.toLocaleString()} / night
                </div>
              </div>
            </Paper>
          )}

          <div className="grid grid-cols-2 gap-6">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 bg-white border border-gray-300 rounded-xl p-6 shadow-sm"
            >
              <TextField
                label="Guest Name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                fullWidth
                required

              />
              <TextField
                label="Phone"
                value={guestContact}
                onChange={(e) => setGuestContact(e.target.value)}
                fullWidth
                required

              />


              <div className="grid grid-cols-2 gap-3">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker label="Choose check-in date" value={checkIn} onChange={(newValue) => setCheckIn(newValue)} />
                </LocalizationProvider>

                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker label="Choose check-out date" value={checkOut} onChange={(newValue) => setCheckOut(newValue)} />
                </LocalizationProvider>
              </div>

              <div className="text-xs text-gray-500">
                Check-in: 14:00 • Check-out: 12:00
              </div>


              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-md text-sm">
                  {error}
                </div>
              )}


              <button
                disabled={loading}
                className="hover:opacity-70 disabled:opacity-50 mt-2 btn-primary"
              >
                {loading ? "Creating..." : "Create Reservation"}
              </button>
            </form>


            <div className="border rounded-xl p-6 bg-gray-50 h-fit">
              <h3 className="font-semibold mb-4">
                Reservation Summary
              </h3>
              <div className="flex justify-between text-sm mb-2">
                <span>
                  {villa?.name}
                </span>
              </div>

              <div className="flex justify-between text-sm mb-2">
                <span>Check In</span>
                <span>
                  {checkIn ? checkIn.format("DD MMM YYYY") : "-"}
                </span>
              </div>

              <div className="flex justify-between text-sm mb-2">
                <span>Check Out</span>
                <span>
                  {checkOut ? checkOut.format("DD MMM YYYY") : "-"}
                </span>
              </div>

              <div className="border-t mt-4 pt-4 flex justify-between font-semibold">
                <span>Total Price</span>
                <span>
                  IDR {totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}