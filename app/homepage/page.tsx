import Button from "../components/button/Button";

export default function page() {
  return (
    <div className=" relative w-full  h-screen">
      <div
        className="
          flex flex-col md:flex-row
    bg-[#E88069]
    bg-[url('/bg-pattern-hero-home.svg')]
    bg-no-repeat
    bg-auto
    md:bg-right
    lg:bg-top-right
    bg-blend-overlay
    absolute left-0 top-0
    border-2 border-red-950
    md:px-12 lg:px-24"
      >
        <div className="   border-2 border-black w-full h-[394px]">
          <h1>Award-winning custom designs and digital branding solutions</h1>
          <p>
            With over 10 years in the industry, we are experienced in creating
            fully responsive websites, app design, and engaging brand
            experiences. Find out more about our services.
          </p>
          <Button />
        </div>

        <div className="  relative border-2 border-black w-full h-[394px] overflow-hidden">
          <img
            src="/image-hero-phone.png"
            alt="Hero phone"
            className="  fixed
      top-[120px]
      left-[420px]
      object-none
      pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
