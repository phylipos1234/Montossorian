import React from 'react'
import './radioButton.css'
import { CiViewTable } from "react-icons/ci";
import { VscGraph } from "react-icons/vsc";



const RadioButtons = ({selected,handleChange} ) => {
    
  return (
<div class="radio-inputs">
		<label>
			<input checked={selected==='table'} className="radio-input" type="radio" name="view"  value='table' onChange={handleChange} />
				<span className="radio-tile">
					<span className="radio-icon">
                    <CiViewTable />
					</span>
					<span className="radio-label">Table View</span>
				</span>
		</label>
		<label>
			<input checked={selected==='graph'} className="radio-input" type="radio" name="view" value='graph' onChange={handleChange} />
			<span className="radio-tile">
				<span className="radio-icon">
                <VscGraph />
				</span>
				<span className="radio-label">Graph View</span>
			</span>
		</label>
		
</div>
  )
}

export default RadioButtons