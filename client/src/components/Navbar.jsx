function Navbar() {
    const NavItem = ({label}) => (
        <li className="flex items-center justify-center h-full flex-1 active:bg-black active:text-white">{label}</li>
    );


    return (
    <nav className="fixed bottom-0 w-full text-gray-800 border-t-2 border-gray-300 shadow-[0_-2px_4px_rgba(0,0,0,0.1)]">
        <ul className="flex justify-around h-10 items-center">
            <NavItem label="Home" />
            <NavItem label="History" />
            <NavItem label="Data" />
        </ul>
    </nav>    
    )
}

export default Navbar