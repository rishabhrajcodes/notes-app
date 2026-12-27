import { Search } from "lucide-react"

export const Header = () => {
    return(
        <div className="flex gap-4 justify-center items-center">
            <Search className="text-gray-500" size={20}/>
            <input type="text" placeholder="Search..." className="focus:outline-none"/>
        </div>
    )
}