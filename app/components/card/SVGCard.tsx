import { SVGProps } from "@/component/types/CardProps";

export default function SVGCard({
  title = "",
  height = "200px",
  width = "200px",
  rounded = "full",
  paraGraph = "",
  image="",
}: SVGProps) {
  return (
    <div className=" border-2 border-black p-6 flex flex-col md:flex-row lg:flex-col">
      <div className="
     border-2 border-black p-6
    flex items-center justify-center 
    bg-cover rounded-2xl bg-center 
    h-[var(--h-height)] 
    w-[var(--h-width)] 
    rounded-[var(--h-rounded)]
    bg-[image:var(--img-image)]"
        style={
          {
            "--h-height": height,
            "--h-width": width,
            "--h-rounded": rounded,
              "--img-image": `url(${image})`,
          } as React.CSSProperties
        } 
      >


      
      </div>
      <div className="bg-red-300 border-2 border-black p-6">
        {title}
        {paraGraph}
      </div>
    </div>
  );
}
