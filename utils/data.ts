import { BsHouseCheck, BsHouses } from "react-icons/bs";
import { IoMdPeople } from "react-icons/io";
import { MdOutlinePayment } from "react-icons/md";
import { PiNotePencilLight } from "react-icons/pi";
import { RxDashboard } from "react-icons/rx";
import { TbReportAnalytics } from "react-icons/tb";

export const navItems = [
    {
        name: 'Dashboard',
        contextTitle: "Overview of your villa management performance",
        href: '/dashboard',
        icon: RxDashboard
    },
    { 
        name: 'Frontdesk', 
        contextTitle: "Manage daily check-ins, check-outs, and guest interactions", 
        href: '/frontdesk', 
        icon: PiNotePencilLight 
    },
    { 
        name: 'Properties', 
        contextTitle: "Manage your villa properties", 
        href: '/properties', 
        icon: BsHouses 
    },
    { 
        name: 'Guests', 
        contextTitle: "Manage all guest information", 
        href: '/guests', 
        icon: IoMdPeople 
    },
    { 
        name: 'Payments', 
        contextTitle: "Manage and track all payment transactions", 
        href: '/payments', 
        icon: MdOutlinePayment 
    },
    { 
        name: 'Reports', 
        contextTitle: "Generate and view detailed reports on villa performance", 
        href: '/reports', 
        icon: TbReportAnalytics 
    },
]

export const overviewStats = [
    { textTitle: "Today's", boldTitle: "Check-in", value: '12' },
    { textTitle: "Today's", boldTitle: "Check-out", value: '8' },
    { textTitle: 'Total', boldTitle: 'Villas', value: '8' },
    { textTitle: 'Total', boldTitle: 'Available Villas', value: '24' },
    { textTitle: 'Monthly', boldTitle: 'Revenue', value: 'Rp 45M' },
]

// export const filterOptions = [
//     { label: 'All', value: 'all', total: 32 },
//     { label: 'Available', value: 'available', total: 24 },
//     { label: 'Booked', value: 'booked', total: 8 },
// ]