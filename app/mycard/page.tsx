import Responsive from "../components/card/Responsive";

export default function ResponsiveCard() {
  return (
    <div className="
    border-2 
    border-red-500
    mx-auto max-w-screen-xl 2xl:max-w-screen-2xl
    grid grid-cols-1 
    lg:grid-cols-2 
    gap-4 
    py-6 px-6 md:px-12 lg:px-24">
      <div className="
      bg-red-500 
      rounded-xl
      
      lg:row-span-2 
      flex items-center justify-center 
      
      w-full
     
      h-[250px]
      md:h-[200px]
      lg:h-[640px]
       
      text-white text-xl

      bg-[url('/mobile-image-app.jpg')] 
      md:bg-[url('/tablet-image.jpg')] 
      lg:bg-[url('/Desktop-image.jpg')] 

      bg-blend-multiply 
      bg-contain 
      bg-no-repeat 
      bg-cover
      hover:bg-[#c06c5a]">
        Cover All Rows
      </div>
      <div className="
      bg-red-500 
      rounded-xl
      flex items-center justify-center 
      
      
      w-full
      h-[250px]
      md:h-[200px]
      lg:h-[308px]
       
 
       
      text-white text-xl

      bg-[url('/mobile-image-app.jpg')] 
      md:bg-[url('/tablet-image.jpg')] 
      lg:bg-[url('/Desktop-image.jpg')] 

      bg-blend-multiply 
      bg-contain 
      bg-no-repeat 
      bg-cover
      hover:bg-[#c06c5a]">
        Card 2
      </div>
      <div className="bg-red-500 
      rounded-xl
      flex items-center justify-center 
      
      
      w-full
      h-[250px]
      md:h-[200px]
      lg:h-[308px]
       
 
       
      text-white text-xl

      bg-[url('/mobile-image-app.jpg')] 
      md:bg-[url('/tablet-image.jpg')] 
      lg:bg-[url('/Desktop-image.jpg')] 

      bg-blend-multiply 
      bg-contain 
      bg-no-repeat 
      bg-cover
      hover:bg-[#c06c5a]">
        Card 3
      </div>
    </div>
  );
}
