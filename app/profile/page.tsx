import PortFolio from "../components/card/PortFolio";
import { buttonStyles } from "../components/cva/CVA";

export default function Profile() {
  return (
    <main className="flex justify-center ">
      <div className="flex flex-wrap justify-center gap-8 w-full max-w-7xl">
        <PortFolio title="Web Development" />
           <PortFolio title="Web Development" />
              <PortFolio title="Web Development" />
              <button className={ buttonStyles({size:"lg", borderWeight:"light"})}>Click me </button>
      </div>
      
    </main>
  );
}
