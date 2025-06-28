import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui2/card";
import { ArrowUpRight, VideoIcon } from "lucide-react"; // Make sure you have lucide-react installed

export function Stucourse() {
  return (
    <>
      <h1 className="flex justify-center w-full mt-[20px] font-extrabold  text-xl">
        My Course
      </h1>
      <div className="flex md:flex-wrap  xl:flex-nowrap xl:gap-6 sm:flex-wrap sm:justify-center sm:gap-3  md:gap-5 mt-[25px] rounded-xl justify-between">
      
        <Card className="w-[350px] relative">
          <CardHeader>
            <CardTitle className="text-sm font-light ">BDS</CardTitle>
          </CardHeader>
          <CardContent className="pl-[10px] pb-10">
            <p>
            BDS undergraduate degree program in dentistry that prepares students to become dental professionals who can diagnose, prevent, and treat oral diseases and conditions. 
            </p>
          </CardContent>

          <a
            href="https://example.com/bds" // Replace with your actual link
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 text-blue-500 hover:text-blue-800 transition-colors"
          >
            <ArrowUpRight size={30} />
          </a>
        </Card>

        <Card className="w-[350px] relative">
          <CardHeader>
            <CardTitle className="font-light ">BAMS</CardTitle>
          </CardHeader>
          <CardContent className="pl-[10px] pb-10">
            <p>
            BAMS stands for Bachelor of Ayurvedic Medicine and Surgery. It's an undergraduate degree program in Ayurvedic medicine, a traditional Indian system of medicine.
            </p>
          </CardContent>

          <a
            href="https://example.com/bhms" // Replace with your actual link
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 text-blue-500 hover:text-blue-800 transition-colors"
          >
            <ArrowUpRight size={30} />
          </a>
        </Card>

        <Card className="w-[350px] relative">
          <CardHeader>
            <CardTitle className="font-light ">BHMS</CardTitle>
          </CardHeader>
          <CardContent className="pl-[10px] pb-10">
            <p>
              BHMS stands for Bachelor of Homoeopathic Medicine and Surgery, an
              undergraduate degree program in the field of homoeopathy.
            </p>
          </CardContent>

          <a
            href="https://example.com/bhms" // Replace with your actual link
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 text-blue-500 hover:text-blue-800 transition-colors"
          >
            <ArrowUpRight size={30} />
          </a>
        </Card>
      </div>

      <h1 className="flex justify-left w-[60%] mt-[20px] font-extrabold pt-4 text-xl ">
        Course Recordings
      </h1>
      <div className="flex flex-col gap-1 py-2 border-2 border-solid w-[40%] max-h-[150px] mt-6 overflow-y-scroll">
        <p className="flex items-center gap-2 ">
          <VideoIcon className="w-4 h-4 text-blue-800 flex items-center gap-2 ml-2" />
          Science in BDS_ Prof. Bansi Savaliya
        </p>

        <p className="flex items-center gap-2">
          <VideoIcon className="w-4 h-4 text-blue-800 flex items-center gap-2 ml-2" />
          Tech in BHMS_ Prof. Bharat Parmar
        </p>

        <p className="flex items-center gap-2">
          <VideoIcon className="w-4 h-4 text-blue-800 flex items-center gap-2 ml-2" />
          Lab in BHMS_ Prof. Nency Roowala
        </p>

        <p className="flex items-center gap-2">
          <VideoIcon className="w-4 h-4 text-blue-800 flex items-center gap-2 ml-2" />
          Lab in BAMS_ Prof. Tushar Sodawala
        </p>

        <p className="flex items-center gap-2">
          <VideoIcon className="w-4 h-4 text-blue-800 flex items-center gap-2 ml-2" />
          Lab in BDS_ Prof. Nehal Jain
        </p>
        <p className="flex items-center gap-2">
          <VideoIcon className="w-4 h-4 text-blue-800 flex items-center gap-2 ml-2" />
          Lab in BDS_ Prof. Nehal Jain
        </p>
      
      
      </div>
    </>
  );
}