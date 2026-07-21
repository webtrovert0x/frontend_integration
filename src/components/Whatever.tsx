import React from 'react'
import {App} from '../hooks/anything'

const whatever = () => {
    const {viewNumber, setNumber, increment, data, isPending, isError, isSuccess} = App()
  return (
    <div>whatever</div>
  )
}

export default whatever