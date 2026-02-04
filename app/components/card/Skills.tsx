import { OpenProps } from "@/component/types/CardProps";
export default function Skills({
  height = { sm: "250px", md: "200px", lg: "308" },
  width = { sm: "100%", md: "100%", lg: "100%" },
  title = "",
  rowSpan = "1",
  image,
}: OpenProps) {
  return (
    <div
      className="flex items-center justify-center 
                 bg-cover rounded-2xl bg-center 
                 h-[var(--h-sm)] md:h-[var(--h-md)] lg:h-[var(--h-lg)]
                 w-[var(--w-sm)] md:w-[var(--w-md)] lg:w-[var(--w-lg)]


                /* The background uses a variable for the overlay color */
                bg-[image:linear-gradient(var(--overlay),var(--overlay)),var(--img-sm)]

                md:bg-[image:linear-gradient(var(--overlay),var(--overlay)),var(--img-md)]

                lg:bg-[image:linear-gradient(var(--overlay),var(--overlay)),var(--img-lg)]

                /* Update only the color variable on hover */
                
                [--overlay:rgba(239,68,68,0.5)] hover:[--overlay:rgba(59,130,246,0.5)] 
                transition-all duration-500"
      style={
        {
          gridRow: `span ${rowSpan} / span ${rowSpan}`,
          /* height variables */
          "--h-sm": height.sm,
          "--h-md": height.md,
          "--h-lg": height.lg,
          /* width variables  */
          "--w-sm": width.sm,
          "--w-md": width.md,
          "--w-lg": width.lg,

          /* images variables  */
          "--img-sm": `url(${image?.sm})`,
          "--img-md": `url(${image?.md})`,
          "--img-lg": `url(${image?.lg})`,
        } as React.CSSProperties
      }
    >
      {title}
    </div>
  );
}
