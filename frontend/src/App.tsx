// A temporary page to check that Tailwind and our color tokens work.
// We'll replace it with the real converter card in the next lesson.

const swatches = [
  { name: 'navy', className: 'bg-navy text-cream' },
  { name: 'maroon', className: 'bg-maroon text-cream' },
  { name: 'rust', className: 'bg-rust text-cream' },
  { name: 'amber', className: 'bg-amber text-navy' },
  { name: 'cream', className: 'bg-cream text-navy' },
]

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[2.5rem] bg-white p-8 shadow-2xl">
        <h1 className="mb-6 text-2xl font-bold text-maroon">Our palette</h1>

        <ul className="space-y-3">
          {swatches.map((swatch) => (
            <li
              key={swatch.name}
              className={`rounded-full px-6 py-3 font-semibold ${swatch.className}`}
            >
              {swatch.name}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export default App
