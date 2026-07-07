import { createBrowserRouter } from "react-router-dom";
import MiniLayout from "../layout/MiniLayout";
import Home from "../pages/Home/Home";
import Tournament from "../pages/Tournament/Tournament";
import Profile from "../pages/Profile/Profile";
import Wallet from "../pages/Wallet/Wallet";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ProtectedRoutes from "./ProtectedRoutes";
// import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminRoute from "./AdminRoute";
import TournamentDetail from "../pages/Tournament/TournamentDetail";
import GameParticipant from "../pages/admin/GameParticipant";
import MatchParticipants from "../pages/admin/ParticipantsName";
import ParticipantsName from "../pages/admin/ParticipantsName";
import ParticipantProfile from "../pages/admin/ParticipantProfile";
import MyMatches from "../pages/userpage/MyMatches";
import EditProfile from "../pages/Profile/EditProfile";
import Contact from "../pages/contact/Contact";
import CreateTournamentPage from "../pages/admin/CreateTournamentPage";
import EmployeeRouter from "./EmployeeRouter";
import AdminDashboard from "../pages/admin/AdminDashboard";
import TournamentPageDashboard from "../pages/admin/TournamentPageDashboard";
import AllUsersPageDashboard from "../pages/admin/AllUsersPageDashboard";


export const router = createBrowserRouter([
    {
        path:'/',
        element:<MiniLayout/>,

        children:[
            {
                path:'/',
                element:<Home/>
            },
            {
                path:"/tournaments",
                element:<Tournament/>
            },
            {
                path:"/match-detail/:id",
                element:<TournamentDetail/>
            },
            {
                path:"/profile",
                element:(
                    
                        <Profile/>
                   
                )
            },{
                path:"/my-matches",
                element:<MyMatches/>
            },
            {
                path:"edit-profile",
                element:<EditProfile/>
            },
            {
                path:"/contact-us",
                element:<Contact/>
            },
            {
                path:"/wallet",
                element:(
                    
                        <Wallet/>
                    
                )
            },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/signup",
                element:<Signup/>
            },
            {
                path:'/admin',
                element:(
                    <EmployeeRouter>
                        <CreateTournamentPage/>
                    </EmployeeRouter>
                )
            },
            {
                path:'/game-participants',
                element:(
                    <EmployeeRouter>
                        <GameParticipant/>
                    </EmployeeRouter>
                )
            },
            {
                path:'/match-participants/:id',
                element:(
                    <EmployeeRouter>
                        <ParticipantsName/>
                    </EmployeeRouter>
                )
            },{
                path:"/match-participant-profile/user/:id/game/:gameId",
                element:<EmployeeRouter>
                    <ParticipantProfile/>
                </EmployeeRouter>
            },
            {
                path:"admin-dashboard",
                element:<AdminRoute>
                    <AdminDashboard/>
                </AdminRoute>
            },
            {
                path:"/tournament-page-dashboard/:id",
                element:<EmployeeRouter>
                    <TournamentPageDashboard/>
                </EmployeeRouter>
            },
            {
                path:"/get-all-users-dashboard",
                element:<EmployeeRouter>
                    <AllUsersPageDashboard/>
                </EmployeeRouter>
            }
            
        ]
    }
])