

export default function Responsive() {
  return (
    <div className="container mx-auto p-4">
  <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">

    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img 
        src="https://via.placeholder.com/600x400" 
        alt="Sample Image"
        className="w-full h-64 md:h-40 lg:h-64 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">Card Title</h2>
        <p className="text-gray-600 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
  </div>
</div>
  )
}
