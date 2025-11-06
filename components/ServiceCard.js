export default function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="text-3xl mb-4 text-blue-600">
        {service.serviceDetails?.serviceIcon && (
          <span>{service.serviceDetails.serviceIcon}</span>
        )}
      </div>
      <h3 className="text-xl font-bold mb-2">{service.title}</h3>
      <p className="text-gray-600">{service.serviceDetails?.shortDescription}</p>
    </div>
  );
}