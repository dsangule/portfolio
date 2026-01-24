import Image from "next/image"
import Link from "next/link"

function Project({ item }) {
  return (
    <div className="bg-black flex flex-col text-white rounded-md h-full">
      {item.imgsrc && (
        <Image src={item.imgsrc} alt="Project image" height={500} width={500} className="w-full h-auto rounded-md" />
      )}
      <div className="p-4 pr-6 flex flex-col w-full">
        <p className="text-xl font-oswald mb-1 md:mb-2">
          {item.title}
        </p>
        <p className="font-akshar font-extralight flex-grow">
          {item.desc}
        </p>
        {item.link && (
          <div className="mt-4">
            <Link href={item.link} target="_blank" className="bg-white text-black text-xs p-0 flex w-fit pr-1 rounded-full gap-1">
              <Image
                src={
                  item.link.includes("github.com")
                    ? "/GitHub.svg"
                    : item.link.includes("itch.io")
                      ? "/itch-io.svg"
                      : "/globe.svg"
                }
                alt="Link icon"
                height={300}
                width={300}
                className="w-6 p-[2px]"
              />
              <p className="content-center h-6 pr-2">
                {
                  item.link.includes("github.com")
                    ? "Github Repository"
                    : item.link.includes("itch.io")
                      ? "Itch.io Page"
                      : "View Project"
                }
              </p>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Project