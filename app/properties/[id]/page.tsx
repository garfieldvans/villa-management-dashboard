import { getPropertyById } from '@/services/properties.service'
import Image from 'next/image'
import './detail-property.css'
import { FaMapLocationDot } from 'react-icons/fa6'
import Link from 'next/link'
import { IoReturnUpBack } from 'react-icons/io5'

export default async function PropertyDetail({
    params,
}: {
    params: Promise<{ id: string }>
}) {

    const { id } = await params
    const property = await getPropertyById(id)

    const photos = property?.photos || []

    const mainPhoto = photos[0]
    const gridPhotos = photos.slice(1, 5)
    const remaining = photos.length - 5

    return (
        <div className="main-container">

            <div className="main-content p-2">

                <div className="content-section p-4">
                    <div className="fallback-wrapper mb-2">
                        <Link href={'/properties'} className='fallback-btn'> <IoReturnUpBack size={20} />Back to Properties</Link>
                    </div>

                    {photos.length > 0 && (

                        <div className="section-images">

                            {/* LEFT 50% */}
                            <div className="thumbnail-main">

                                <Image
                                    src={mainPhoto}
                                    alt="main photo"
                                    width={600}
                                    height={600}
                                    loading='eager'
                                    className="object-cover property-img"
                                />

                            </div>


                            {/* RIGHT 50% */}
                            <div className="img-grid">

                                {gridPhotos.map((photo: string, index: number) => {

                                    const isLast = index === 3 && remaining > 0

                                    return (
                                        <div
                                            key={index}
                                            className="img-grid-item"
                                        >

                                            <Image
                                                src={photo}
                                                alt={`photo-${index}`}
                                                width={600}
                                                height={600}
                                                className="object-cover property-img"
                                            />

                                            {isLast && (

                                                <div className="remaining-overlay">

                                                    +{remaining}

                                                </div>

                                            )}

                                        </div>
                                    )
                                })}

                            </div>

                        </div>

                    )}

                    <div className="field-detail mt-4">
                        <h2 className="field-title">{property?.name}</h2>
                        <span className='field-text-small'><FaMapLocationDot size={20} /> {property?.address}</span>

                        <div className="content-context">
                            <div className="price-card">
                                <span className="price-text">IDR. {property?.price?.toLocaleString()} <small>/ night</small></span>
                            </div>
                            <div className="facilities-container">
                                {property?.facilities.map((f, i) => (
                                    <div key={i} className="facility-item">
                                        <span>{f}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="story-field mt-4">
                            <h3 className="story-title">Description</h3>
                            <p className="story-content mt-2">
                                {property?.description}
                            </p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}