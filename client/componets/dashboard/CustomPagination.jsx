import { Pagination } from '@mui/material'

const CustomPagination = () => {
  return (
    <div className='flex items-center justify-end'>
    <Pagination count={10} color="primary" className='mt-4' />
    </div>
  )
}

export default CustomPagination