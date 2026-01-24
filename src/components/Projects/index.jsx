import Project from "./Project"

function Projects() {

  const projects = [
    {
      key: 1,
      title: "First Responders Alliance",
      desc: "A project made for hack genesis, an online hackathon conducted on Devfolio.",
      imgsrc: "/projects/void-hack-genesis.png",
      link: "https://github.com/dsangule/void-hack-genesis",
    },
    {
      key: 2,
      title: "Respiratory Signal Classification",
      desc: "Presented abstract at ISoE-2025 (https://isoe-2025.org/). Implemented HPSS, extracted 237 features and trained XGBoost and LightGBM models. Utilized Borderline SMOTE and Bayesian Optimization to boost model accuracy to 92.35%, validating the effectiveness of spectral decomposition over standard DSP techniques.",
      imgsrc: "",
      link: "",
    },
    {
      key: 3,
      title: "RoboWars",
      desc: "A First Person Shooter multiplayer game made using Unity engine for Student Mentorship Programme by Loop Club of School of Engineering, Jawaharlal Nehru University, Delhi.",
      imgsrc: "/projects/robo-wars.png",
      link: "https://dsangule.itch.io/robowars",
    },
    {
      key: 4,
      title: "PixNity",
      desc: "A lightweight and intuitive desktop application for image processing, built using PyQt6 and OpenCV. It offers a set of interactive filters and effects that can be applied in real-time with an easy-to-use GUI.",
      imgsrc: "/projects/pixnity.png",
      link: "https://github.com/dsangule/PixNity",
    },
    {
      key: 5,
      title: "Diseased Plant Image Classification",
      desc: "Utilized pretrained models (ResNet, EfficientNetV2, ViT, GoogleNet) with modified classification layers to classify diseased plant images. Implemented transfer learning techniques to improve plant disease detection accuracy across diverse agricultural datasets.",
      imgsrc: "",
      link: "",
    },
    {
      key: 6,
      title: "Veil of the Ancients - Game Jam submission",
      desc: "Gather mystical resources and perform ancient rituals to protect a peaceful forest from a looming supernatural storm in this top-down action RPG.",
      imgsrc: "/projects/veil-of-the-ancients.png",
      link: "https://itch.io/jam/brackeys-12/rate/2974149",
    },
    {
      key: 7,
      title: "Detective Moo",
      desc: "Moo has put on their detective hat again to solve the new mystery on the farm. Play as detective moo, explore the world and interact with other animals to crack the case. Lookout for hidden secrets!",
      imgsrc: "/projects/detective-moo.png",
      link: "https://abstractxan.itch.io/detective-moo-ep1",
    },
  ]

  return (
    <div className="bg-white min-h-[50vh] px-[5vw] py-[3vw]" id="projects">
      <p className="text-3xl sm:text-5xl font-akshar text-center mb-8">Projects</p>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {projects.map((project) => {
          return <div key={project.key} className="break-inside-avoid">
            <Project item={project} />
          </div>
        })}
      </div>
    </div>
  )
}

export default Projects