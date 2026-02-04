import Skills from "../components/card/Skills";

export default function ResponsiveCard() {
  return (
    <div
      className="
    border-2 
    border-red-950
    mx-auto max-w-screen-xl 2xl:max-w-screen-2xl
    grid grid-cols-1 
    lg:grid-cols-2 
    gap-8 
    py-12 px-12 md:px-12 lg:px-24"
    >
      <Skills 
      title="Card A" 
      rowSpan="2" 
      height={{ sm: "250px", md: "200px", lg: "640px" }}
      image={{ sm: "/mobile-image-app.jpg", md: "/tablet-image-app.jpg", lg: "/Desktop-image-app.jpg" }}/>
      <Skills 
      title="Card A"  
      height={{ sm: "250px", md: "200px", lg: "308px" }}
      image={{ sm: "/mobile-image-app.jpg", md: "/tablet-image-app.jpg", lg: "/Desktop-image-app.jpg" }}/>

      <Skills 
      title="Card A"  
      height={{ sm: "250px", md: "200px", lg: "308px" }}
      image={{ sm: "/mobile-image-app.jpg", md: "/tablet-image-app.jpg", lg: "/Desktop-image-app.jpg" }}/>
    </div>
  );
}
