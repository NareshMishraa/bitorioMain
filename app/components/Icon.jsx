import Image from "next/image";
import image1 from "../assets/icon1.png";
import image2 from "../assets/icon2.png";
import image3 from "../assets/icon3.png";
import image4 from "../assets/icon4.png";
import image5 from "../assets/icon5.png";

export default function Icon() {
  return (
    <div className="py-6">
      <div className="flex flex-wrap justify-center gap-8 w-[90%] mx-auto">
        {[image1, image2, image3, image4, image5].map((img, idx) => (
          <Image
            key={idx}
            src={img}
            alt={`Logo ${idx + 1}`}
            width={202}
            height={60}
            className="object-contain 
              w-[180px] h-[50px] 
              sm:w-[150px] sm:h-[40px] 
              md:w-[180px] md:h-[50px] 
              lg:w-[201px] lg:h-[60px]"
          />
        ))}
      </div>
    </div>
  );
}
