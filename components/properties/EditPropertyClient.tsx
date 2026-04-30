'use client'

import PropertyForm from "@/components/properties/property-form"
import { useRouter } from "next/navigation"

export default function EditPropertyClient({ property }: any) {

  const router = useRouter()

  async function handleUpdate(formData: FormData) {

    await fetch(`/api/properties/${property.id}`, {
      method: "PUT",
      body: formData
    })

    router.push("/properties")
    router.refresh()
  }

  return (
    <div className="page-wrapper">
      <h1>Edit Property</h1>

      <PropertyForm
        initialData={property}
        onSubmit={handleUpdate}
      />
    </div>
  )
}