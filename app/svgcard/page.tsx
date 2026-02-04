import SVGCard from "../components/card/SVGCard";
export default function page() {
  return (
    <div
      className="
    w-full
    border-2 
    place-items-center
    border-red-950
    grid grid-cols-1 
    lg:grid-cols-3 
    gap-8 
    py-12 px-12 md:px-12 lg:px-24"
    >
      <SVGCard title="Card 1" height="250px" width="250px" rounded="1000px" image="/illustration-passionate.svg"/>
      <SVGCard title="Card 1" height="250px" width="250px" rounded="1000px" image="/illustration-passionate.svg" />
      <SVGCard title="Card 1" height="250px" width="250px" rounded="1000px" image="/illustration-passionate.svg" />
    </div>
  );
}
