import React from 'react'
import InsideLayout from '../../shared/insideLayout'
import { Separator } from '../../components/ui2/Separator'
import { Accordion } from '../../components/ui2/Accordian'
export default function Course() {
  return (
    <>
    <InsideLayout>
      <div className="main flex justify-between  flex-col w-full rounded-2xl">
        <div className="sylabus flex justify-center align-center text-2xl font-semibold " >Your Sylabus</div>
        <Separator orientation='horizontal' />
        <div className="sylaybus content flex flex-col flex wrap gap-4">
          <Accordion title=" 🧠 Human Anatomy">
           <div className="mian flex flex-col">
            <h1 className='text-lg font-bold'>Study of  🧍‍♂️human body structure through dissection and models. Covers:</h1>
            <div className='text-medium flex flex-col gap-3 mt-3'>
            <p> 👉 Gross anatomy (organs and systems)</p>
            <p> 👉 Embryology (development of the fetus)</p>
            <p> 👉 Histology (microscopic structure of tissues)</p>
            <p> 👉 Neuroanatomy</p>
            </div>
           </div>
          </Accordion>
          <Accordion title="💓 Physiology ">
           <div className="mian flex flex-col">
            <h1 className='text-lg font-bold'>Understand 🫀 normal body functions and mechanisms. Includes:</h1>
            <div className='text-medium flex flex-col gap-3 mt-3'>
            <p> 👉 Cardiovascular system</p>
            <p> 👉 Respiratory system</p>
            <p> 👉 Nervous system</p>
            <p> 👉 Hormonal regulation</p>
            <p> 👉 Muscle & kidney functions</p>
            </div>
           </div>
          </Accordion>
          <Accordion title="🧪 Biochemistry">
           <div className="mian flex flex-col">
            <h1 className='text-lg font-bold'>Explores the chemical processes of the human body 🧬. Topics include:</h1>
            <div className='text-medium flex flex-col gap-3 mt-3'>
            <p> 👉 Enzymes </p>
            <p> 👉 Proteins, lipids, carbohydrates</p>
            <p> 👉 Vitamins and metabolism</p>
            <p> 👉 Molecular biology basics</p>
            </div>
           </div>
          </Accordion>
        </div>
      </div>
    </InsideLayout>
    </>
  )
}

