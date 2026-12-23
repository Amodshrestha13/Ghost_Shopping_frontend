import HomeCard from "./HomeCard"

function HomeData() {
  const clothes = [
    { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPDjkzH29uUDf8RMG6HTinrsOwZAOqqJZ6uVQFdfCaDpaU9h3dfgXIXog&s=10" },
    { image: "https://tamedpsychotic.com/cdn/shop/files/Red-Washed-Hoodie_Secondary_01_d694c2ab-9879-404b-a359-e4db4497e5a7.jpg?v=1795214477&width=720" },
    { image: "https://tamedpsychotic.com/cdn/shop/files/MONTY_Button-Up-Shirt_Olive_Cover_01_e18e2f05-3d6e-4c33-a152-d92305e1baf8.jpg?v=1795214484&width=720" },
    { image:"https://tamedpsychotic.com/cdn/shop/files/SHOPHAND_Double-Knee-Carpenter-Pant_Charcoal_Cover_01_600fdfdf-15f2-4e6d-8919-54616b12b2e3.jpg?v=1795214561&width=720" }

  ]

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(60px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .fade-up {
          animation: fadeUp 0.8s ease-out backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .fade-up { animation: none; }
        }
      `}</style>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 max-w-[1500px] mx-auto">
        {clothes.map((cloth, index) => (
          <div
            key={index}
            className="fade-up  "
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="h-full overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl [&_img]:transition-transform [&_img]:duration-700 hover:[&_img]:scale-110">
              <HomeCard {...cloth} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default HomeData