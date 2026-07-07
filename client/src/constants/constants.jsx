import { RiDashboard2Line, RiGamepadLine, RiMoneyRupeeCircleLine, RiSettingsLine, RiUserLine } from "react-icons/ri";

export const sidebarInfo = [
    {id:"Dashboard", content:"Dashboard", icon: <RiDashboard2Line />, path:"/admin-dashboard"},
    {id:"users", content:"users", icon: <RiUserLine />, path:"/get-all-users-dashboard"},
    {id:"Tournaments", content:"Tournaments", icon: <RiGamepadLine />, path:"/"},
    {id:"Participants", content:"Participants", icon: <RiGamepadLine />, path:"/"},
    {id:"Setting", content:"Setting", icon: <RiSettingsLine />, path:"/"},
    {id:"Help", content:"Help", icon: <RiUserLine />, path:"/"},
]

export const dashboardStatsCardStaticData = [
    {id:'users', tag:"Total Users", icon:<RiUserLine /> },
    {id:'tournaments', tag:"Total Tournaments", icon: <RiGamepadLine/>},
    {id:'employees', tag:"Total Employees", icon: <RiDashboard2Line />},
    {id:'revenue', tag:"Total Revenue", icon: <RiMoneyRupeeCircleLine /> },
]

export const tournamentTableStaticData = [
    {id:"Name", title:"Name"},
    {id:"Date", title:"Date"},
    {id:"Time", title:"Time"},
    {id:"Status", title:"Status"},
    {id:"page", title:" To page"},

]


export const userTableStaticData = [
    {id:"Username", title:"Username"},
    {id:"Email", title:"Email"},
    {id:"Role", title:"Role"},
    {id:"Status", title:"Status"},

]




