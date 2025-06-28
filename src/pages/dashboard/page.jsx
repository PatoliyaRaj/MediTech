import InsideLayout from "../../shared/insideLayout";
import { Wlcome } from "./Dashbordelement/wlcome";
import { Stddetails } from "./Dashbordelement/Stddetails";
import { LArningsatus } from "./Dashbordelement/Larningsatus";
import { Separator } from "../../components/ui2/Separator";
import post1 from "../../shared/svgicons/dashpost.jpg"
import { Stucourse } from "./Dashbordelement/Stucourse";
export default function Home() {
  return (
    <>
      <InsideLayout>
        <div>
          <Wlcome>Mr.Dhruvesh</Wlcome>
          <Stddetails ProgramName="Bachelor of Medicine and Bachelor of Surgery (MBBS)" Department="Department of Medical Sciences" />
        </div>
        <Separator orientation="horizontal" className="my-4" />
        <LArningsatus />
          <img src={post1}   alt="" className="w-full rounded-3xl  mt-10  hover:shadow-xl hover:scale-[0.99] transition-shadow duration-800 ease-in-out dark:hover:shadow-white-xl mb-[50px] " />
          <Separator orientation="horizontal" className="my-4 " />
        <Stucourse/>
      </InsideLayout>   
    </>
  );
}

