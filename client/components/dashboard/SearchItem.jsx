import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

const SearchItems = ({value,set}) => {
  return (
    <div className='border flex items-center p-2 w-[90%] md:w-[30%] rounded-[10px] bg-[#F7FBFF] '>
        <SearchRoundedIcon />
        <input type="text" placeholder='Search' className='outline-none ml-2 bg-[#F7FBFF]' />
           
        
    </div>
  )
}

export default SearchItems