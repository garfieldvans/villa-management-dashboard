"use client"

import {
  TextField,
  Button,
  Paper,
  Typography,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from "@mui/material"

import { useState } from "react"
import { MdDelete } from "react-icons/md"
import { IoAdd } from "react-icons/io5"

export default function PropertyForm({
  initialData,
  onSubmit
}: any) {

  const [form, setForm] = useState({
    name: initialData?.name ?? "",
    address: initialData?.address ?? "",
    description: initialData?.description ?? "",
    price: initialData?.price ?? "",
    capacity: initialData?.capacity ?? 1,
    facilities: initialData?.facilities ?? [],
    status: initialData?.status ?? "available"
  })

  const [facilityInput, setFacilityInput] = useState("")
  const [photos, setPhotos] = useState<(File | string | null)[]>(
    initialData?.photos?.length
      ? [...initialData.photos, null]
      : [null, null]
  )

  const [preview, setPreview] = useState<(string | null)[]>(
    initialData?.photos?.length
      ? [...initialData.photos, null]
      : [null, null]
  )

  function addFacility() {
    if (!facilityInput) return

    setForm({
      ...form,
      facilities: [...form.facilities, facilityInput]
    })

    setFacilityInput("")
  }

  function removeFacility(index: number) {
    const updated = [...form.facilities]
    updated.splice(index, 1)
    setForm({
      ...form,
      facilities: updated
    })
  }


  function handleUpload(index: number, file: File) {

    const newPhotos = [...photos]
    const newPreview = [...preview]

    newPhotos[index] = file
    newPreview[index] = URL.createObjectURL(file)

    const filledPhotos = newPhotos.filter((p) => p !== null)
    const filledPreview = newPreview.filter((p) => p !== null)

    setPhotos([...filledPhotos, null])
    setPreview([...filledPreview, null])
  }


  function removePhoto(index: number) {

    const newPhotos = [...photos]
    const newPreview = [...preview]

    newPhotos.splice(index, 1)
    newPreview.splice(index, 1)

    const filteredPhotos = newPhotos.filter((p) => p !== null)
    const filteredPreview = newPreview.filter((p) => p !== null)

    setPhotos([...filteredPhotos, null])
    setPreview([...filteredPreview, null])
  }


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const validPhotos = photos.filter((p) => p !== null)

    if (!initialData && validPhotos.length < 2) {
      alert("Minimal upload 2 photos")
      return
    }

    const formData = new FormData()
    formData.append("data", JSON.stringify(form))

    validPhotos.forEach((file) => {
      formData.append("photos", file as File)
    })

    await onSubmit(formData)
  }


  return (
    <Paper sx={{ p: 4, maxWidth: 900 }}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField
          label="Property Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <TextField
          label="Address"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />
        <TextField
          label="Description"
          multiline
          rows={4}
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        <TextField
          label="Price per Night (IDR)"
          type="number"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: Number(e.target.value) })
          }
        />
        <TextField
          label="Capacity (people)"
          type="number"
          value={form.capacity}
          onChange={(e) =>
            setForm({ ...form, capacity: Number(e.target.value) })
          }
        />

        {initialData && (
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={form.status}
              label="Status"
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value
                })
              }
            >
              <MenuItem value="available">
                Available
              </MenuItem>
              <MenuItem value="booked">
                Booked
              </MenuItem>
            </Select>
          </FormControl>
        )}

        <Typography>
          Facilities
        </Typography>

        <div className="flex flex-wrap gap-2">
          {form.facilities.map((facility: string, index: number) => (
            <div
              key={index}
              className="flex items-center gap-2 border px-3 py-1 rounded"
            >
              {facility}
              <IconButton
                size="small"
                onClick={() => removeFacility(index)}
              >
                <MdDelete size={16} />
              </IconButton>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <TextField
            label="Add facility"
            value={facilityInput}
            onChange={(e) =>
              setFacilityInput(e.target.value)
            }
            fullWidth
          />
          <Button
            variant="outlined"
            onClick={addFacility}
          >
            Add
          </Button>
        </div>

        <Typography>
          Property Photos
        </Typography>
        <div className="flex gap-3 flex-wrap">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative w-28 h-28 border rounded-lg overflow-hidden flex items-center justify-center bg-gray-50"
            >
              {preview[index] ? (
                <>
                  <img
                    src={preview[index]!}
                    className="w-full h-full object-cover"
                  />
                  <IconButton
                    size="small"
                    onClick={() => removePhoto(index)}
                    className="!absolute !top-1 !right-1 !bg-white"
                  >
                    <MdDelete size={16} />
                  </IconButton>
                </>
              ) : (

                <label className="cursor-pointer flex flex-col items-center text-gray-500 text-sm">
                  <IoAdd size={24} />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) =>
                      e.target.files &&
                      handleUpload(index, e.target.files[0])
                    }
                  />
                </label>
              )}
            </div>
          ))}
        </div>

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Save Property
        </Button>
      </form>
    </Paper>
  )
}