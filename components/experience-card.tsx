import Link from "next/link"
import Image from "next/image"

interface Experience {
  id: string
  title: string
  description: string
  location: string
  price: number
  image_url: string
}

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link href={`/experience/${experience.id}`}>
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200">
        <div className="relative h-48 w-full">
          <Image
            src={experience.image_url || "/placeholder.svg"}
            alt={experience.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{experience.title}</h3>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{experience.location}</span>
          </div>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{experience.description}</p>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500">From </span>
              <span className="text-lg font-bold text-gray-900">₹{experience.price}</span>
            </div>
            <button className="px-4 py-2 bg-yellow-400 text-black text-sm font-medium rounded hover:bg-yellow-500 transition-colors">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
