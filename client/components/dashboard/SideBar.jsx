import { useContext, createContext, useState, ReactNode } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import { useMediaQuery } from 'react-responsive';




const SidebarContext = createContext();




export default function Sidebar({ children ,sidebarCollapsed,setSidebarCollapsed,user}) {
  const [expanded, setExpanded] = useState(true);
  const isMobile = useMediaQuery({ maxWidth: 640 });

  return (
    <aside className={"h-screen  font-Poppins fixed top-0 left-0 z-30 " + ((  sidebarCollapsed) ? "hidden" : "w-64")}>
      <nav className="h-full flex flex-col bg-[#75abe0] border-r shadow-sm">
        <div className="p-4 pb-2 flex justify-between items-center">
          <img
            src="../../assets/med-central-icon.svg"
            className={`overflow-hidden transition-all ${
              expanded ? "w-32" : "w-0"
            }`}
            alt=""
          />
          <button
            onClick={() => {
              setSidebarCollapsed(!sidebarCollapsed);
              // setExpanded((curr) => !curr)
            }
            }
            className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
          >
             <MenuIcon /> 
          </button>
        </div>

        <SidebarContext.Provider value={{ sidebarCollapsed }}>
          <ul className="flex-1 px-3">{children}</ul>
        </SidebarContext.Provider>

        <div className="border-t flex p-3">
          <img
            src="https://ui-avatars.com/api/?background=c7d2fe&color=3730a3&bold=true"
            alt=""
            className="w-10 h-10 rounded-[10px]"
          />
          <div
            className={`
              flex justify-between items-center
              overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}
          `}
          >
            <div className="leading-4">
              <h4 className="font-semibold">{user.firstName} {user.lastName}</h4>
            </div>
            {/* <MoreVertical size={20} /> */}
          </div>
        </div>
      </nav>
    </aside>
  );
}



export function SidebarItem({ icon, text, active, type, alert }) {
  const context = useContext(SidebarContext);
  const isMobile = useMediaQuery({ maxWidth: 640 });

  if (!context) {
    throw new Error("SidebarItem must be used within a Sidebar");
  }

  const { expanded } = context;

  return (
   <>
   <li
      className={`
        relative flex items-center py-2 px-3 my-1
        font-medium rounded-[10px] cursor-pointer
        transition-colors group
        ${
          active
            ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-800"
            : "hover:bg-indigo-50 text-gray-600"
        }

    `}
    >
      {icon}
      <span
        className={`overflow-hidden transition-all ${
          true ? "w-52 ml-3" : "w-0"
        }`}
      >
        {text}
      </span>
      {alert && (
        <div
          className={`absolute right-2 w-2 h-2 rounded bg-indigo-400 ${
            expanded ? "" : "top-2"
          }`}
        />
      )}

      {/* {!expanded && ( */}
        <div
          className={`
          absolute left-full rounded-[10px] px-2 py-1 ml-6
          bg-indigo-100 text-indigo-800 text-sm
          invisible opacity-20 -translate-x-3 transition-all
          group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
      `}
        >
          {text}
        </div>
      {/* )} */}
    </li>
   </>
  );
}




