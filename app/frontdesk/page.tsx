"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Backdrop, Box, Fade, FormControl, IconButton, InputBase, InputLabel, MenuItem, Modal, Paper, Popover, Select, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TablePagination, TableRow, TextField, Typography } from "@mui/material"
import { PiMagnifyingGlass } from "react-icons/pi"
import Link from "next/link"
import { HiOutlineDotsVertical } from "react-icons/hi"
import { FaRegPenToSquare } from "react-icons/fa6"
import { RiDeleteBin2Line } from "react-icons/ri"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"
import { DatePicker } from "@mui/x-date-pickers/DatePicker"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { Dayjs } from "dayjs"
import dayjs from "dayjs"

export default function FrontdeskPage() {

  const [reservations, setReservations] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)
  const [selectedId, setSelectedId] = useState<string | any>(null)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [openModal, setOpenModal] = useState(false)

  const [editData, setEditData] = useState<any>({
    id: "",
    guestName: "",
    guestContact: "",
    checkIn: null as Dayjs | null,
    checkOut: null as Dayjs | null,
    status: ""
  })

  const open = Boolean(anchorEl)
  const id = open ? 'actions-popover' : undefined
  const router = useRouter()

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    resId: string
  ) => {
    setAnchorEl(event.currentTarget)
    setSelectedId(resId)
  }

  const handleClose = () => {
    setAnchorEl(null)
    setSelectedId(null)
  }


  useEffect(() => {

    fetch("/api/reservations")
      .then(res => res.json())
      .then(data => setReservations(data))

  }, [])

  const filtered = reservations.filter((r) => {
    const keyword = search.toLowerCase()

    return (
      r.guestName?.toLowerCase().includes(keyword) ||
      r.guestContact?.toLowerCase().includes(keyword) ||
      r.villa?.name?.toLowerCase().includes(keyword)
    )
  })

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


  const paginated = rowsPerPage > 0 ? filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : filtered

  const deleteReservation = async (id: string) => {
    const confirmDelete = confirm("Delete this reservation?")
    if (!confirmDelete) return

    await fetch(`/api/reservations/${id}`, {
      method: "DELETE"
    })

    setReservations(prev => prev.filter(r => r.id !== id))
    handleClose()
  }

  const updateReservation = async (id: string) => {
    const res = await fetch(`/api/reservations/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...editData,
        checkIn: editData.checkIn?.toISOString(),
        checkOut: editData.checkOut?.toISOString()
      })
    })

    let updated = null
    try {
      updated = await res.json()
    } catch {
      updated = null
    }

    if (!res.ok) {
      alert(updated.message)
      return
    }

    setReservations(prev =>
      prev.map(r =>
        r.id === editData.id ? { ...r, ...updated } : r
      )
    )

    setOpenModal(false)
  }

  return (
    <div className="main-container">
      <div className="main-content p-2">
        <div className="content-section p-4">
          <div className="flex justify-between items-center mb-4">
            <Paper
              sx={{ p: "2px 4px", display: "flex", alignItems: "center", width: 400 }}
            >
              <InputBase
                sx={{ flex: 1 }}
                placeholder="Search reservations..."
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
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600", textWrap: "nowrap" }}>Guest Name</TableCell>
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600", textWrap: "nowrap" }}>Guest Contact</TableCell>
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600", textWrap: "nowrap" }}>Villa unit</TableCell>
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600", textWrap: "nowrap" }}>Check In</TableCell>
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600", textWrap: "nowrap" }}>Check Out</TableCell>
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600", textWrap: "nowrap" }}>Status</TableCell>
                  <TableCell sx={{ fontSize: "1rem", fontWeight: "600" }}></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginated.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.guestName}</TableCell>
                    <TableCell>{r.guestContact}</TableCell>
                    <TableCell>{r.villa?.name}</TableCell>
                    <TableCell>{new Date(r.checkIn).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(r.checkOut).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <span className={`status-badge status-${r.status?.toLowerCase()}`}>
                        {r.status?.charAt(0)?.toUpperCase() + r.status?.slice(1) || ""}
                      </span>
                    </TableCell>
                    <TableCell>
                      <button
                        className='row-action'
                        onClick={(e) => handleClick(e, r.id)}
                      >
                        <HiOutlineDotsVertical size={20} />
                      </button>
                    </TableCell>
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
            <Popover
              id={id}
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
            >

              <div className='popover-actions'>
                <button
                  className='btn-popover'
                  onClick={() => {
                    const res = reservations.find(r => r.id === selectedId)
                    if (!res) return

                    setEditData({
                      id: res.id,
                      guestName: res.guestName,
                      guestContact: res.guestContact,
                      checkIn: dayjs(res.checkIn),
                      checkOut: dayjs(res.checkOut),
                      status: res.status
                    })

                    setOpenModal(true)
                    handleClose()
                  }}
                >
                  <FaRegPenToSquare size={16} /> Edit
                </button>

                <button
                  className='btn-popover text-red-500'
                  onClick={() => deleteReservation(selectedId)}
                >
                  <RiDeleteBin2Line size={16} /> Delete
                </button>

              </div>

            </Popover>
          </TableContainer>
        </div>
      </div>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openModal}
        onClose={() => setOpenModal(false)}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openModal}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 24, p: 4 }}>
            <div className="modal-form">
              <Typography variant="h6" component="h2" gutterBottom>
                Edit Reservation
              </Typography>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  updateReservation(editData.id)
                }}
                className="flex flex-col gap-3">
                <TextField
                  size="small"
                  sx={{ marginBottom: "1rem" }}
                  label="Guest Name"
                  value={editData.guestName}
                  onChange={(e) =>
                    setEditData({ ...editData, guestName: e.target.value })
                  }
                  required
                  fullWidth
                />
                <TextField
                  sx={{ marginBottom: "1rem" }}
                  size="small"
                  label="Guest Contact"
                  value={editData.guestContact}
                  onChange={(e) =>
                    setEditData({ ...editData, guestContact: e.target.value })
                  }
                  required
                  fullWidth
                />

                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Check In"
                    value={editData.checkIn}
                    onChange={(newValue) =>
                      setEditData({ ...editData, checkIn: newValue })
                    }
                  />

                  <DatePicker
                    label="Check Out"
                    value={editData.checkOut}
                    minDate={editData.checkIn}
                    onChange={(newValue) =>
                      setEditData({ ...editData, checkOut: newValue })
                    }
                  />
                </LocalizationProvider>


                <FormControl size="small">
                  <InputLabel id="demo-select-small-label">Status</InputLabel>
                  <Select
                    sx={{ width: "100%" }}
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    value={editData.status ? editData.status : "confirmed"}
                    label="Status"
                    onChange={(e) =>
                      setEditData({ ...editData, status: e.target.value })
                    }
                  >
                    <MenuItem value="confirmed">Confirmed</MenuItem>
                    <MenuItem value="checked-in">Checked In</MenuItem>
                    <MenuItem value="checked-out">Checked Out</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>


                <button className="btn-primary mt-2" type="submit">
                  Update Reservation
                </button>
              </form>
            </div>
          </Box>
        </Fade>
      </Modal>
    </div>
  )
}