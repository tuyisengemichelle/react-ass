function Modules() {
  const modules = [
    "Database",
    "Data Structure",
    "Backend",
    "Windows Server",
    "PHP",
    "Node.js"
  ];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Modules</h1>
      <ul className="list-disc pl-6">
        {modules.map((mod, index) => (
          <li key={index}>{mod}</li>
        ))}
      </ul>
    </div>
  );
}

export default Modules;
