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
                    <AdminRoute>
                        <CreateTournamentPage/>
                    </AdminRoute>
                )
            },
            {
                path:'/game-participants',
                element:(
                    <AdminRoute>
                        <GameParticipant/>
                    </AdminRoute>
                )
            },
            {
                path:'/match-participants/:id',
                element:(
                    <AdminRoute>
                        <ParticipantsName/>
                    </AdminRoute>
                )
            },{
                path:"/match-participant-profile/user/:id/game/:gameId",
                element:<AdminRoute>
                    <ParticipantProfile/>
                </AdminRoute>
            }
            
        ]
    }
])