"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { IconButton, InputBase, Paper, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow } from "@mui/material"
import { PiMagnifyingGlass } from "react-icons/pi"
import Link from "next/link"

export default function FrontdeskPage() {

  const [reservations, setReservations] = useState<any[]>([])
  const [search, setSearch] = useState("")

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)

  const router = useRouter()

  useEffect(() => {

    fetch("/api/reservations")
      .then(res => res.json())
      .then(data => setReservations(data))

  }, [])

  const filtered = reservations.filter((r) =>
    r.guestName.toLowerCase().includes(search.toLowerCase())
  )

  const handleChangePage = (
    event: unknown,
    newPage: number
  ) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)

  }


  const paginated =
    rowsPerPage > 0
      ? filtered.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      )
      : filtered

  return (
    <div className="main-container">
      <div className="main-content p-4">
        <div className="content-section p-2">
          <div className="flex justify-between items-center mb-4">
            <Paper
              sx={{ p: "2px 4px", display: "flex", alignItems: "center", width: 400 }}
            >
              <InputBase
                sx={{ flex: 1 }}
                placeholder="Search guest..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <IconButton>
                <PiMagnifyingGlass size={20} />
              </IconButton>
            </Paper>

            <Link href="/frontdesk/select-unit" className="btn-primary">
              Create Reservation
            </Link>
          </div>


          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
              <TableHead>
                <TableRow className='head-table'>
                  <TableCell sx={{fontSize:"1rem", fontWeight:"600"}}>Guest Name</TableCell>
                  <TableCell sx={{fontSize:"1rem", fontWeight:"600"}}>Guest Contact</TableCell>
                  <TableCell sx={{fontSize:"1rem", fontWeight:"600"}}>Villa unit</TableCell>
                  <TableCell sx={{fontSize:"1rem", fontWeight:"600"}}>Check In</TableCell>
                  <TableCell sx={{fontSize:"1rem", fontWeight:"600"}}>Check Out</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginated.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell>{r.guestName}</TableCell>
                    <TableCell>{r.guestContact}</TableCell>
                    <TableCell>{r.villa?.name}</TableCell>
                    <TableCell>{new Date(r.checkIn).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(r.checkOut).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>

              <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[10, 25, { label: "All", value: -1 }]}
                    colSpan={5}
                    count={filtered.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    slotProps={{
                      select: {
                        inputProps: {
                          "aria-label": "rows per page",
                        },
                        native: true,
                      },
                    }}
                  />
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        </div>
      </div>
    </div>
  )
}