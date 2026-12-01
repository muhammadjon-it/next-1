
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import storyImage from "@/public/images/image_4.webp";

const About = async () => {

  const t = await getTranslations("AboutPage");

  const card = [
    {
      id: "01",
      name: t("values.integrity.name"),
      title: t("values.integrity.description"),

    }, {
      id: "02",
      name: t("values.craftsmanship.name"),
      title: t("values.craftsmanship.description"),

    }, {
      id: "03",
      name: t("values.people.name"),
      title: t("values.people.description"),

    },
  ]

  return (
    <>
      <section className="relative h-[600px] w-full bg-[#08090A] text-white px-20">

        <Image
          src="/images/Generated.webp"
          alt="Velocity automotive"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className='relative z-10 pt-28 space-y-6'>
          <p className='text-[12px] text-[#C7A879]'>{t("hero.eyebrow")}</p>
          <h1 className='text-6xl font-["Times_New_Roman"] tracking-[5px] pt-2'>{t("hero.title1")}</h1>
          <h1 className='text-6xl font-["Times_New_Roman"] tracking-[5px] pt-2'>{t("hero.title2")}</h1>
          <p className='text-[16px] pt-3 tracking-wide'>{t("hero.description")}</p>
        </div>
      </section>

      <section className="bg-[#08090A] p-20">
        <div className='text-white px-25 p-15 bg-[#111315] flex justify-between items-center rounded-2xl'>
          <div className='w-100 space-y-4'>
            <p className='text-[#C7A879] text-[14px]'>{t("story.eyebrow")}</p>
            <h1 className='text-4xl font-["Times_New_Roman"] tracking-wide'>{t("story.title1")}</h1>
            <h1 className='text-4xl font-["Times_New_Roman"] tracking-wide'>{t("story.title2")}</h1>
            <p className='text-[12px] text-[gray]'>{t("story.description")}</p>
            <p className='text-[#C7A879] text-[14px]'>{t("story.note")}</p>
          </div>

          <div>
            <Image
              src={storyImage}
              alt="Velocity story"
              sizes="480px"
              loading="lazy"
              className="w-120 h-auto"
            />
          </div>

        </div>
      </section>

      <section className="p-20 bg-[#08090A] text-white flex gap-5">
        <div className="p-5 rounded-lg bg-[#191C1F] w-140">
          <p className="text-[#C7A879] text-sm">{t("mission.eyebrow")}</p>
          <h1 className='text-2xl font-["Times_New_Roman"] pt-3 tracking-[4px]'>{t("mission.title1")}</h1>
          <h1 className='text-2xl font-["Times_New_Roman"] tracking-[4px]'>{t("mission.title2")}</h1>
          <p className="text-[14px] text-[gray] pt-3">{t("mission.description")}</p>
        </div>

        <div className="p-5 rounded-lg bg-[#191C1F] w-140">
          <p className="text-[#C7A879] text-sm">{t("vision.eyebrow")}</p>
          <h1 className='text-2xl font-["Times_New_Roman"] pt-3 tracking-[4px]'>{t("vision.title1")}</h1>
          <h1 className='text-2xl font-["Times_New_Roman"] tracking-[4px]'>{t("vision.title2")}</h1>
          <p className="text-[14px] text-[gray] pt-3">{t("vision.description")}</p>
        </div>
      </section>

      <section className='p-20 bg-[#08090A] text-white'>
        <p className='text-[#C7A879]'>{t("values.eyebrow")}</p> <br />
        <h1 className='text-4xl font-["Times_New_Roman"]'>{t("values.title")}</h1>

        <div className='flex justify-between py-8 gap-5'>
          {
            card.map((el) => {
              return (
                <div key={el.id} className='rounded-lg bg-[#111315] p-4 space-y-4'>
                  <p className='text-[#C7A879]'>{el.id}</p>
                  <h1 className='font-["Times_New_Roman"] text-2xl'>{el.name}</h1>
                  <p className='text-[15px] text-[gray]'>{el.title}</p>
                </div>
              )
            })
          }
        </div>
      </section>

      <section className='flex justify-around items-center text-[gray] bg-[#111315] py-7 border-y-2 border-[#393B3D]'>
        <p className="flex flex-col">
          <span className='text-4xl font-["Times_New_Roman"] py-2 text-[#C7A879]'>
            12+
          </span>
          {t("stats.experience")}
        </p>

        <p className="flex flex-col">
          <span className='text-4xl font-["Times_New_Roman"] py-2 text-[#C7A879]'>
            500+
          </span>
          {t("stats.clients")}
        </p>

        <p className="flex flex-col">
          <span className='text-4xl font-["Times_New_Roman"] py-2 text-[#C7A879]'>
            150+
          </span>
          {t("stats.vehicles")}
        </p>

        <p className="flex flex-col">
          <span className='text-4xl font-["Times_New_Roman"] py-2 text-[#C7A879]'>
            18
          </span>
          {t("stats.brands")}
        </p>
      </section>

      <section className='flex justify-between px-20 py-15 text-white items-center bg-[#171513] border-y-2 border-[#2A2D2F]'>
        <div>
          <p className='text-[#C7A879] text-sm'>{t("cta.eyebrow")}</p> <br />
          <h1 className='text-4xl font-["Times_New_Roman"] tracking-[5px]'>{t("cta.title")}</h1>
        </div>

        <button className='bg-[#C7A879] text-[12px] text-black px-3 py-4 rounded-md'>{t("cta.button")}</button>
      </section>
    </>
  )
}

export default About
