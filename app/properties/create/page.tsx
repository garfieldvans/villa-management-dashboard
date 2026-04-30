'use client'

import PropertyForm from "@/components/properties/property-form"
import { useRouter } from "next/navigation"

export default function NewPropertyPage() {

  const router = useRouter()

  async function handleCreate(formData: FormData) {

    await fetch("/api/properties", {
      method: "POST",
      body: formData
    })

    router.push("/properties")
    router.refresh()
  }

  return (
    <div className="main-container">
      <div className="main-content p-6">
        <PropertyForm onSubmit={handleCreate} />
      </div>
    </div>
  )
}