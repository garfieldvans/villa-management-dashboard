'use client'

import {
  Popover,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { FaRegPenToSquare } from 'react-icons/fa6'
import { HiOutlineDotsVertical } from 'react-icons/hi'
import { RiDeleteBin2Line } from 'react-icons/ri'
import { VscOpenPreview } from 'react-icons/vsc'

export default function PropertiesTable({ properties }: any) {
  const router = useRouter()
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)
  const [selectedId, setSelectedId] = useState<string | any>(null)

  const open = Boolean(anchorEl)
  const id = open ? 'actions-popover' : undefined

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    villaId: string
  ) => {
    setAnchorEl(event.currentTarget)
    setSelectedId(villaId)
  }

  const handleClose = () => {
    setAnchorEl(null)
    setSelectedId(null)
  }

  async function handleDelete(id: string) {
  const confirmDelete = confirm("Delete this property?")

  if (!confirmDelete) return

  await fetch(`/api/properties/${id}`, {
    method: "DELETE"
  })

  handleClose()
  router.refresh()
}

  return (
    <>
      <Table className='border-primary'>

        <TableHead>
          <TableRow className='head-table'>
            <TableCell sx={{fontSize:"1rem", fontWeight:"600", textWrap: "nowrap" }}>Name</TableCell>
            <TableCell sx={{fontSize:"1rem", fontWeight:"600", textWrap: "nowrap" }}>Location</TableCell>
            <TableCell sx={{fontSize:"1rem", fontWeight:"600", textWrap: "nowrap" }}>Capacity</TableCell>
            <TableCell sx={{fontSize:"1rem", fontWeight:"600", textWrap: "nowrap" }}>Price</TableCell>
            <TableCell sx={{fontSize:"1rem", fontWeight:"600", textWrap: "nowrap" }}>Status</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>

          {properties.map((villa: any) => (

            <TableRow key={villa.id}>

              <TableCell>{villa.name}</TableCell>
              <TableCell>{villa.address}</TableCell>
              <TableCell>{villa.capacity}</TableCell>
              <TableCell>${villa.price}</TableCell>

              <TableCell>
                {villa.status != null ? (
                  <span
                    className={`unit-status ${villa.status === "available" ? "available" : "booked"}`}
                  >
                    {villa.status === "available" ? "Available" : "Booked"}
                  </span>
                ) : null}
              </TableCell>

              <TableCell>
                <button
                  className='row-action'
                  onClick={(e) => handleClick(e, villa.id)}
                >
                  <HiOutlineDotsVertical size={20} />
                </button>
              </TableCell>
            </TableRow>
          ))}

        </TableBody>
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

          <Link
            href={`/properties/${selectedId}`}
            className='btn-popover'
            onClick={handleClose}
          >
            <VscOpenPreview size={16} /> Detail
          </Link>

          <Link
            href={`/properties/${selectedId}/edit`}
            className='btn-popover'
            onClick={handleClose}
          >
            <FaRegPenToSquare size={16} /> Edit
          </Link>

          <button
            className='btn-popover text-red-500'
            onClick={() => handleDelete(selectedId)}
          >
            <RiDeleteBin2Line size={16} /> Delete
          </button>

        </div>

      </Popover>

    </>
  )
}