import { PortFolioCard } from "@/component/types/CardProps";

export default function PortFolio(props: PortFolioCard) {
  return (
    <div
      className="w-full 
        aspect-square 
        sm:max-w-[350px] 
        rounded-2xl 
        overflow-hidden 
        shadow-lg "
    >
      <div
        className="w-full h-full 
                      bg-blue-500 
                      bg-[url('/zahir.png')] 
                      bg-blend-multiply 
                      bg-contain 
                      bg-no-repeat 
                      bg-center
                      hover:bg-[#c06c5a]
                      flex flex-col items-center justify-center gap-2"
      >
        <h3 className="text-white font-bold text-lg md:text-xl lg:text-2xl drop-shadow-md">
          {props.title}
        </h3>
        <a
          href="#"
          className="flex 
          items-center 
          gap-2 
          text-white 
          px-4 
          py-1 
          transition-transform 
          active:scale-90 "
        >
          View Project{" "}
          <span>
            <img
              src="/icon-right-arrow.svg"
              alt="icon"
              className="w-[10px] h-[10px]"
            />
          </span>
        </a>
      </div>
    </div>
  );
}
