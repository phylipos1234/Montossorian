
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import React from 'react'
function DebouncedInput({
    value: initialValue,
    onChange,
    debounce = 500,
    ...props
  }) {
    const [value, setValue] = React.useState(initialValue)
  
    React.useEffect(() => {
      setValue(initialValue)
    }, [initialValue])
  
    React.useEffect(() => {
      const timeout = setTimeout(() => {
        onChange(value)
      }, debounce)
  
      return () => clearTimeout(timeout)
    }, [value])
  
    return (
      <div className='border flex items-center p-2 py-2.5  w-[90%] md:w-[50%] lg:w-[40%] xl:w-[30%] rounded-l-[20px] rounded-r-[20px] bg-[#F7FBFF]' >
        <SearchOutlinedIcon className='text-gray-500  ' />
        <input  {...props} value={value} onChange={e => setValue(e.target.value)} className='outline-none ml-2 bg-[#F7FBFF]' />
      </div>
    )
  }


  export default DebouncedInput;
  