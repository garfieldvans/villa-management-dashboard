import EditPropertyClient from "@/components/properties/EditPropertyClient"
import { getPropertyById } from "@/services/properties.service"

export default async function EditPropertyPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {

    const { id } = await params

    const property = await getPropertyById(id)

    return <EditPropertyClient property={property} />
}