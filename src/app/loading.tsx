import React from 'react'
import { FadeLoader } from 'react-spinners'

export default function loading() {
  return <>
  <div className='h-screen flex justify-center items-center'><FadeLoader color="#16A34A" /></div>
  </>
}

