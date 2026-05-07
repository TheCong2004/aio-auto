import React from "react";

const themes = [
  {
    name: "Modern Light",
    description: "A clean, minimal theme with light backgrounds and vibrant accents.",
    preview: "/public/images/theme-light.png",
    active: true,
  },
  {
    name: "Dark Pro",
    description: "A sleek, dark theme for night owls and professionals.",
    preview: "/public/images/theme-dark.png",
    active: false,
  },
  {
    name: "Colorful Play",
    description: "A playful, colorful theme for creative stores.",
    preview: "/public/images/theme-colorful.png",
    active: false,
  },
];

const DesignThemesDashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">Theme Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {themes.map((theme) => (
          <div
            key={theme.name}
            className={`rounded-lg shadow-lg p-6 border-2 transition-all duration-200 ${theme.active ? "border-primary bg-primary/5" : "border-gray-200 bg-white"}`}
          >
            <img
              src={theme.preview}
              alt={theme.name}
              className="w-full h-40 object-cover rounded mb-4 border"
            />
            <h2 className="text-lg font-semibold mb-2">{theme.name}</h2>
            <p className="text-gray-500 mb-4">{theme.description}</p>
            {theme.active ? (
              <span className="inline-block px-3 py-1 text-xs rounded bg-primary text-white">Active</span>
            ) : (
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition">Activate</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesignThemesDashboard;
