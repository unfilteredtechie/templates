function AboutPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white shadow rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">About</h1>
        <p className="text-gray-600 mb-4">
          This is a production-ready React application built with:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>React 19</li>
          <li>React Router v7</li>
          <li>TypeScript</li>
          <li>Vite</li>
          <li>Tailwind CSS</li>
        </ul>
      </div>
    </div>
  )
}

export default AboutPage
