import React, {useState} from 'react'
import { createRenderer } from 'react-dom/test-utils'

const ShipIcon = ({selectedValue}) => {
  return (
    <div>
       🚀
       {selectedValue}
    </div>
  )
}

export default ShipIcon