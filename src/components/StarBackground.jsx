import stars from "../assets/textures/8k_stars_milky_way.jpg";

export default function StarBackground() {
  return (
    <div
      className="fixed inset-0 -z-20 bg-cover bg-center opacity-20"
      style={{
        backgroundImage: `url(${stars})`,
      }}
    />
  );
}